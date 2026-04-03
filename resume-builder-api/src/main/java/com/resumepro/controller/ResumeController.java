package com.resumepro.controller;

import com.resumepro.dto.ReorderRequest;
import com.resumepro.dto.ResumeRequest;
import com.resumepro.model.DesignSettings;
import com.resumepro.model.Resume;
import com.resumepro.model.Section;
import com.resumepro.service.ResumeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resumes")
@RequiredArgsConstructor
public class ResumeController {

    private final ResumeService resumeService;

    @GetMapping
    public ResponseEntity<List<Resume>> getUserResumes(Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(resumeService.getUserResumes(userId));
    }

    @PostMapping
    public ResponseEntity<Resume> createResume(@Valid @RequestBody ResumeRequest request,
                                                Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(resumeService.createResume(request, userId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Resume> getResume(@PathVariable String id,
                                             Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(resumeService.getResume(id, userId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Resume> updateResume(@PathVariable String id,
                                                @Valid @RequestBody ResumeRequest request,
                                                Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(resumeService.updateResume(id, request, userId));
    }

    @PatchMapping("/{id}/sections")
    public ResponseEntity<Resume> updateSections(@PathVariable String id,
                                                  @RequestBody List<Section> sections,
                                                  Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(resumeService.updateSections(id, sections, userId));
    }

    @PatchMapping("/{id}/design")
    public ResponseEntity<Resume> updateDesign(@PathVariable String id,
                                                @RequestBody DesignSettings design,
                                                Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(resumeService.updateDesign(id, design, userId));
    }

    @PatchMapping("/{id}/reorder")
    public ResponseEntity<Resume> reorderSections(@PathVariable String id,
                                                   @RequestBody ReorderRequest request,
                                                   Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(resumeService.reorderSections(id, request, userId));
    }

    @PostMapping("/{id}/duplicate")
    public ResponseEntity<Resume> duplicateResume(@PathVariable String id,
                                                   Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(resumeService.duplicateResume(id, userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteResume(@PathVariable String id,
                                              Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        resumeService.deleteResume(id, userId);
        return ResponseEntity.noContent().build();
    }
}
