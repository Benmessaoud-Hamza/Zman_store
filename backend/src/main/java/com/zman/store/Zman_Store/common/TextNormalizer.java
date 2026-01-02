package com.zman.store.Zman_Store.common;

import java.text.Normalizer;

public final class TextNormalizer {

    private TextNormalizer() {}

    public static String normalize(String input) {
        if (input == null) return null;

        return Normalizer.normalize(input, Normalizer.Form.NFD)
                .replaceAll("\\p{InCombiningDiacriticalMarks}+", "")
                .toLowerCase()
                .trim();
    }
}
