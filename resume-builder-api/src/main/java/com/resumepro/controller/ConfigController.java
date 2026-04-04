package com.resumepro.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/config")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ConfigController {

    @GetMapping
    public Map<String, Object> getConfig() {
        return Map.of(
            "features", Map.of(
                "premiumTemplates", false,
                "customWatermark", true,
                "pdfExport", true
            ),
            "colorPresets", List.of(
                Map.of("name", "Indigo", "primary", "#4f46e5", "secondary", "#1e1b4b"),
                Map.of("name", "Blue", "primary", "#2563eb", "secondary", "#1e3a5f"),
                Map.of("name", "Emerald", "primary", "#059669", "secondary", "#064e3b"),
                Map.of("name", "Rose", "primary", "#e11d48", "secondary", "#4c0519"),
                Map.of("name", "Purple", "primary", "#7c3aed", "secondary", "#2e1065"),
                Map.of("name", "Amber", "primary", "#d97706", "secondary", "#451a03"),
                Map.of("name", "Teal", "primary", "#0d9488", "secondary", "#134e4a"),
                Map.of("name", "Slate", "primary", "#475569", "secondary", "#0f172a")
            ),
            "fontOptions", List.of(
                "Inter", "Roboto", "Lato", "Open Sans", "Merriweather",
                "Playfair Display", "Montserrat", "Raleway", "Source Sans Pro", "Nunito"
            ),
            "templates", List.of(
                Map.of("id", "classic", "name", "Classic", "color", "#3b82f6"),
                Map.of("id", "modern", "name", "Modern", "color", "#8b5cf6"),
                Map.of("id", "minimal", "name", "Minimal", "color", "#6366f1"),
                Map.of("id", "creative", "name", "Creative", "color", "#ec4899"),
                Map.of("id", "professional", "name", "Professional", "color", "#0ea5e9"),
                Map.of("id", "executive", "name", "Executive", "color", "#f59e0b")
            ),
            "pageSizeOptions", List.of(
                Map.of("id", "a4", "name", "A4", "width", 794, "height", 1123),
                Map.of("id", "letter", "name", "US Letter", "width", 816, "height", 1056)
            )
        );
    }
}
