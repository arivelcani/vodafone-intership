package al.tourist.project.util;

public class PhoneNumUtil {
    public static String normalize(String raw) {
        if (raw == null) return null;

        String p = raw.trim().replace(" ", "");
        if (p.startsWith("+")) {
            p = p.substring(1);
        }
        if (p.startsWith("0")) {
            p = "355" + p.substring(1);
        }
        return p;
    }
}
