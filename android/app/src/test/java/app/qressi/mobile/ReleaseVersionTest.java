package app.qressi.mobile;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public class ReleaseVersionTest {
    @Test
    public void comparesComponentsNumerically() {
        assertTrue(ReleaseVersion.newer("v1.10.0", "1.9.9"));
        assertTrue(ReleaseVersion.newer("2.0.0", "1.99.99"));
        assertTrue(ReleaseVersion.newer("1.0.2", "v1.0.1"));
        assertFalse(ReleaseVersion.newer("v1.0.1", "1.0.1"));
        assertFalse(ReleaseVersion.newer("1.8.9", "1.9.0"));
    }

    @Test
    public void skipsInvalidAndPrereleaseVersions() {
        for (final String tag : new String[]{null, "", "2.0", "v2.00.1", "v2.0.0-beta", "1234567890.0.0"}) {
            assertFalse(ReleaseVersion.newer(tag, "1.0.0"));
            assertFalse(ReleaseVersion.newer("2.0.0", tag));
        }
    }
}
