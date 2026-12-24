package app.qressi.mobile;

import java.util.regex.Pattern;

final class ReleaseVersion {
    private static final Pattern VERSION = Pattern.compile("v?(0|[1-9][0-9]{0,8})\\.(0|[1-9][0-9]{0,8})\\.(0|[1-9][0-9]{0,8})");

    private ReleaseVersion() {}

    static boolean valid(final String version) {
        return version != null && VERSION.matcher(version).matches();
    }

    static boolean newer(final String candidate, final String current) {
        if (!valid(candidate) || !valid(current)) return false;
        final String[] next = candidate.replaceFirst("^v", "").split("\\.");
        final String[] installed = current.replaceFirst("^v", "").split("\\.");
        for (int index = 0; index < 3; index++) {
            final long a = Long.parseLong(next[index]);
            final long b = Long.parseLong(installed[index]);
            if (a != b) return a > b;
        }
        return false;
    }
}
