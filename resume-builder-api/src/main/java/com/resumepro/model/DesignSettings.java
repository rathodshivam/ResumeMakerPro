package com.resumepro.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DesignSettings {
    private String fontFamily = "Inter";
    private String primaryColor = "#2563eb";
    private String secondaryColor = "#1e293b";
    private String accentColor = "#8b5cf6";
    private int headingSize = 18;
    private int subheadingSize = 14;
    private int bodySize = 12;
    private int sectionSpacing = 16;
    private double lineHeight = 1.5;
    private Margins margins = new Margins();

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Margins {
        private int top = 40;
        private int right = 40;
        private int bottom = 40;
        private int left = 40;
    }
}
