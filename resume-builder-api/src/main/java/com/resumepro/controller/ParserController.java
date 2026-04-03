package com.resumepro.controller;

import com.resumepro.model.Section;
import com.resumepro.parser.ParserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/parser")
@RequiredArgsConstructor
public class ParserController {

    private final ParserService parserService;

    @PostMapping("/file")
    public ResponseEntity<List<Section>> parseFile(@RequestParam("file") MultipartFile file) {
        List<Section> sections = parserService.parseResumeFile(file);
        return ResponseEntity.ok(sections);
    }

    @PostMapping("/linkedin")
    public ResponseEntity<List<Section>> parseLinkedIn(@RequestBody Map<String, String> request) {
        String profileUrl = request.get("url");
        List<Section> sections = parserService.parseLinkedIn(profileUrl);
        return ResponseEntity.ok(sections);
    }

    @PostMapping("/naukri")
    public ResponseEntity<List<Section>> parseNaukri(@RequestBody Map<String, String> request) {
        String profileUrl = request.get("url");
        List<Section> sections = parserService.parseNaukri(profileUrl);
        return ResponseEntity.ok(sections);
    }

    @PostMapping("/portfolio")
    public ResponseEntity<List<Section>> parsePortfolio(@RequestBody Map<String, String> request) {
        String portfolioUrl = request.get("url");
        List<Section> sections = parserService.parsePortfolio(portfolioUrl);
        return ResponseEntity.ok(sections);
    }
}
