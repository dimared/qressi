import {Capacitor} from '@capacitor/core';
import {Button, TextInput} from '@gravity-ui/uikit';
import {ArrowDownToLine, ArrowLeft, Clock3, FileText, Heart, Link, Search, Upload, Wifi} from 'lucide-react';
import {useMemo, useRef, useState} from 'react';
import {validateBackup} from './data';
import {getLocale, t} from './i18n';
import {saveFile} from './storage';
import SwipeHistoryRow from './SwipeHistoryRow';
import {LABELS, type Entry, type Notify} from './types';

export default function History({
  entries,
  loaded,
  onSelect,
  onImport,
  onDelete,
  notify,
}: {
  entries: Entry[];
  loaded: boolean;
  onSelect: (entry: Entry) => void;
  onImport: (entries: Entry[]) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  notify: Notify;
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [busy, setBusy] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const filtered = useMemo(
    () =>
      entries.filter((entry) => {
        const matches = `${entry.title} ${entry.data}`
          .toLocaleLowerCase()
          .includes(query.toLocaleLowerCase());
        return (
          matches &&
          (filter === 'all' || (filter === 'favorites' && entry.favorite) || entry.source === filter)
        );
      }),
    [entries, filter, query],
  );

  async function backup() {
    setBusy(true);
    try {
      await saveFile(
        new Blob([JSON.stringify({app: 'qressi', version: 1, entries}, null, 2)], {
          type: 'application/json',
        }),
        `qressi-backup-${new Date().toISOString().slice(0, 10)}.json`,
      );
    } catch {
      notify(t('Не удалось экспортировать историю.'));
    } finally {
      setBusy(false);
    }
  }

  async function restore(file?: File) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      notify(t('Размер резервной копии не должен превышать 10 МБ.'));
      return;
    }
    setBusy(true);
    try {
      const imported = validateBackup(JSON.parse(await file.text()));
      await onImport(imported);
      notify(t('Восстановлено записей: {0}', imported.length));
    } catch (e) {
      notify(e instanceof Error ? e.message : t('Не удалось прочитать копию.'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="page history-page" aria-label={t('История QR-кодов')}>
      <div className="page-heading">
        <h1>{t('История')}</h1>
      </div>
      <div className="history-toolbar">
        <TextInput
          size="xl"
          value={query}
          onUpdate={setQuery}
          placeholder={t('Поиск')}
          startContent={<Search className="history-search-icon" size={19} aria-hidden="true" />}
          controlProps={{'aria-label': t('Поиск по истории')}}
        />
        <div className="backup-actions">
          <Button
            view="outlined"
            size="l"
            disabled={!entries.length || !loaded || busy}
            onClick={() => {
              void backup();
            }}
          >
            <ArrowDownToLine size={17} />{' '}
            {Capacitor.isNativePlatform() ? t('Сохранить историю') : t('Скачать историю')}
          </Button>
          <Button
            view="outlined"
            size="l"
            disabled={!loaded || busy}
            onClick={() => fileInput.current?.click()}
          >
            <Upload size={17} /> {t('Восстановить историю')}
          </Button>
        </div>
        <input
          ref={fileInput}
          hidden
          type="file"
          accept="application/json,.json"
          onChange={(e) => {
            void restore(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      </div>
      <div className="history-filters" role="group" aria-label={t('Фильтр истории')}>
        {[
          {id: 'all', label: t('Все')},
          {id: 'favorites', label: t('Избранное')},
          {id: 'created', label: t('Созданные')},
          {id: 'scanned', label: t('Сканирования')},
        ].map(({id, label}) => (
          <button
            key={id}
            className={filter === id ? 'active' : ''}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {label}
            {id === 'all' && <span>{entries.length}</span>}
          </button>
        ))}
      </div>
      {!loaded ? (
        <div className="empty-state">
          <Clock3 size={36} />
          <h2>{t('Открываем историю…')}</h2>
        </div>
      ) : !filtered.length ? (
        <div className="empty-state">
          <div className="empty-illustration">
            <Clock3 size={36} />
          </div>
          <h2>{entries.length ? t('Пока ничего не найдено') : t('История пуста')}</h2>
          <p>
            {entries.length
              ? t('Попробуй другой запрос или фильтр.')
              : t('Создайте QR или отсканируйте код.')}
          </p>
        </div>
      ) : (
        <div className="history-list">
          <p className="swipe-instruction">
            <ArrowLeft size={16} /> {t('Смахните строку влево, чтобы удалить')}
          </p>
          {filtered.map((entry) => {
            const KindIcon = entry.kind === 'url' ? Link : entry.kind === 'wifi' ? Wifi : FileText;
            return (
              <SwipeHistoryRow
                key={entry.id}
                title={entry.title}
                onOpen={() => onSelect(entry)}
                onDelete={() => onDelete(entry.id)}
                notify={notify}
              >
                <span className={`history-kind kind-${entry.kind}`}>
                  <KindIcon size={23} />
                </span>
                <span className="history-item-content">
                  <strong>{entry.title}</strong>
                  <span>
                    {entry.kind === 'wifi'
                      ? t('Настройки подключения к сети')
                      : entry.data.replace(/\r?\n/g, ' ').slice(0, 100)}
                  </span>
                  <small>
                    {entry.codeFormat && entry.codeFormat !== 'QR_CODE'
                      ? entry.codeFormat.replaceAll('_', ' ')
                      : t(LABELS[entry.kind])}{' '}
                    <i>·</i>{' '}
                    {new Date(entry.date).toLocaleDateString(getLocale(), {day: 'numeric', month: 'short'})}{' '}
                    <i>·</i> {entry.source === 'created' ? t('Создан') : t('Сканирован')}
                  </small>
                </span>
                {entry.favorite && <Heart size={17} className="favorite-heart" fill="currentColor" />}
              </SwipeHistoryRow>
            );
          })}
        </div>
      )}
      <p className="history-footnote">{t('История хранится на этом устройстве · до 1000 кодов')}</p>
    </section>
  );
}
