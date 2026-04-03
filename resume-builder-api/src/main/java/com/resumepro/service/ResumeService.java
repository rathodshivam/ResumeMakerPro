package com.resumepro.service;

import com.resumepro.dto.ReorderRequest;
import com.resumepro.dto.ResumeRequest;
import com.resumepro.exception.ResourceNotFoundException;
import com.resumepro.model.DesignSettings;
import com.resumepro.model.Resume;
import com.resumepro.model.Section;
import com.resumepro.repository.ResumeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ResumeService {

    private final ResumeRepository resumeRepository;

    public List<Resume> getUserResumes(String userId) {
        return resumeRepository.findByUserIdOrderByUpdatedAtDesc(userId);
    }

    public Resume getResume(String resumeId, String userId) {
        Resume resume = resumeRepository.findById(resumeId)
                .orElseThrow(() -> new ResourceNotFoundException("Resume not found"));
        if (!resume.getUserId().equals(userId)) {
            throw new ResourceNotFoundException("Resume not found");
        }
        return resume;
    }

    public Resume createResume(ResumeRequest request, String userId) {
        Resume resume = new Resume();
        resume.setUserId(userId);
        resume.setName(request.getName());
        resume.setTemplateId(request.getTemplateId());
        resume.setDesign(request.getDesign() != null ? request.getDesign() : new DesignSettings());

        if (request.getSections() != null && !request.getSections().isEmpty()) {
            // Ensure each section has an ID
            request.getSections().forEach(section -> {
                if (section.getId() == null || section.getId().isEmpty()) {
                    section.setId(UUID.randomUUID().toString());
                }
            });
            resume.setSections(request.getSections());
        } else {
            resume.setSections(createDefaultSections());
        }

        return resumeRepository.save(resume);
    }

    public Resume updateResume(String resumeId, ResumeRequest request, String userId) {
        Resume resume = getResume(resumeId, userId);
        resume.setName(request.getName());
        resume.setTemplateId(request.getTemplateId());

        if (request.getDesign() != null) {
            resume.setDesign(request.getDesign());
        }

        if (request.getSections() != null) {
            request.getSections().forEach(section -> {
                if (section.getId() == null || section.getId().isEmpty()) {
                    section.setId(UUID.randomUUID().toString());
                }
            });
            resume.setSections(request.getSections());
        }

        return resumeRepository.save(resume);
    }

    public Resume updateSections(String resumeId, List<Section> sections, String userId) {
        Resume resume = getResume(resumeId, userId);
        sections.forEach(section -> {
            if (section.getId() == null || section.getId().isEmpty()) {
                section.setId(UUID.randomUUID().toString());
            }
        });
        resume.setSections(sections);
        return resumeRepository.save(resume);
    }

    public Resume updateDesign(String resumeId, DesignSettings design, String userId) {
        Resume resume = getResume(resumeId, userId);
        resume.setDesign(design);
        return resumeRepository.save(resume);
    }

    public Resume reorderSections(String resumeId, ReorderRequest request, String userId) {
        Resume resume = getResume(resumeId, userId);
        Map<String, Section> sectionMap = resume.getSections().stream()
                .collect(Collectors.toMap(Section::getId, s -> s));

        List<Section> reordered = new ArrayList<>();
        for (int i = 0; i < request.getSectionIds().size(); i++) {
            String sectionId = request.getSectionIds().get(i);
            Section section = sectionMap.get(sectionId);
            if (section != null) {
                section.setOrder(i);
                reordered.add(section);
            }
        }
        resume.setSections(reordered);
        return resumeRepository.save(resume);
    }

    public Resume duplicateResume(String resumeId, String userId) {
        Resume original = getResume(resumeId, userId);
        Resume copy = new Resume();
        copy.setUserId(userId);
        copy.setName(original.getName() + " (Copy)");
        copy.setTemplateId(original.getTemplateId());
        copy.setDesign(original.getDesign());

        List<Section> copiedSections = original.getSections().stream().map(s -> {
            Section newSection = new Section();
            newSection.setId(UUID.randomUUID().toString());
            newSection.setType(s.getType());
            newSection.setTitle(s.getTitle());
            newSection.setOrder(s.getOrder());
            newSection.setVisible(s.isVisible());
            newSection.setData(new HashMap<>(s.getData()));
            return newSection;
        }).collect(Collectors.toList());

        copy.setSections(copiedSections);
        return resumeRepository.save(copy);
    }

    public void deleteResume(String resumeId, String userId) {
        Resume resume = getResume(resumeId, userId);
        resumeRepository.delete(resume);
    }

    private List<Section> createDefaultSections() {
        List<Section> sections = new ArrayList<>();

        // Personal Info
        Map<String, Object> personalData = new LinkedHashMap<>();
        personalData.put("fullName", "John Doe");
        personalData.put("jobTitle", "Senior Software Engineer");
        personalData.put("email", "john.doe@example.com");
        personalData.put("phone", "+1 (555) 123-4567");
        personalData.put("location", "San Francisco, CA");
        personalData.put("linkedin", "linkedin.com/in/johndoe");
        personalData.put("website", "johndoe.dev");
        sections.add(new Section(UUID.randomUUID().toString(), "personal-info", "Personal Information", 0, true, personalData));

        // Summary
        Map<String, Object> summaryData = new LinkedHashMap<>();
        summaryData.put("text", "Experienced software engineer with 8+ years of expertise in building scalable web applications. Passionate about clean code, system design, and mentoring junior developers. Proven track record in leading cross-functional teams and delivering high-impact projects.");
        sections.add(new Section(UUID.randomUUID().toString(), "summary", "Professional Summary", 1, true, summaryData));

        // Experience
        Map<String, Object> expData = new LinkedHashMap<>();
        List<Map<String, Object>> experiences = new ArrayList<>();
        Map<String, Object> exp1 = new LinkedHashMap<>();
        exp1.put("id", UUID.randomUUID().toString());
        exp1.put("jobTitle", "Senior Software Engineer");
        exp1.put("company", "TechCorp Inc.");
        exp1.put("location", "San Francisco, CA");
        exp1.put("startDate", "2022-01");
        exp1.put("endDate", "");
        exp1.put("current", true);
        exp1.put("description", "• Led a team of 8 engineers in developing a microservices architecture serving 2M+ daily users\n• Reduced API response time by 40% through query optimization and caching strategies\n• Implemented CI/CD pipelines that cut deployment time from 2 hours to 15 minutes\n• Mentored 4 junior developers, helping 2 get promoted within 18 months");
        experiences.add(exp1);

        Map<String, Object> exp2 = new LinkedHashMap<>();
        exp2.put("id", UUID.randomUUID().toString());
        exp2.put("jobTitle", "Software Engineer");
        exp2.put("company", "InnovateSoft");
        exp2.put("location", "Austin, TX");
        exp2.put("startDate", "2019-03");
        exp2.put("endDate", "2021-12");
        exp2.put("current", false);
        exp2.put("description", "• Developed and maintained 5 customer-facing React applications with 99.9% uptime\n• Built real-time notification system using WebSockets serving 500K concurrent users\n• Collaborated with product team to define technical requirements for 20+ features");
        experiences.add(exp2);

        expData.put("entries", experiences);
        sections.add(new Section(UUID.randomUUID().toString(), "experience", "Work Experience", 2, true, expData));

        // Education
        Map<String, Object> eduData = new LinkedHashMap<>();
        List<Map<String, Object>> educations = new ArrayList<>();
        Map<String, Object> edu1 = new LinkedHashMap<>();
        edu1.put("id", UUID.randomUUID().toString());
        edu1.put("degree", "Bachelor of Science in Computer Science");
        edu1.put("institution", "University of California, Berkeley");
        edu1.put("location", "Berkeley, CA");
        edu1.put("startDate", "2014-08");
        edu1.put("endDate", "2018-05");
        edu1.put("gpa", "3.8");
        edu1.put("description", "Dean's List • Computer Science Club President • Hackathon Winner 2017");
        educations.add(edu1);
        eduData.put("entries", educations);
        sections.add(new Section(UUID.randomUUID().toString(), "education", "Education", 3, true, eduData));

        // Skills
        Map<String, Object> skillsData = new LinkedHashMap<>();
        List<Map<String, Object>> skills = new ArrayList<>();
        skills.add(Map.of("name", "JavaScript/TypeScript", "level", "expert"));
        skills.add(Map.of("name", "React & Angular", "level", "expert"));
        skills.add(Map.of("name", "Node.js", "level", "advanced"));
        skills.add(Map.of("name", "Python", "level", "advanced"));
        skills.add(Map.of("name", "Java / Spring Boot", "level", "advanced"));
        skills.add(Map.of("name", "AWS / GCP", "level", "advanced"));
        skills.add(Map.of("name", "Docker & Kubernetes", "level", "intermediate"));
        skills.add(Map.of("name", "PostgreSQL / MongoDB", "level", "advanced"));
        skillsData.put("entries", skills);
        sections.add(new Section(UUID.randomUUID().toString(), "skills", "Skills", 4, true, skillsData));

        // Projects
        Map<String, Object> projectsData = new LinkedHashMap<>();
        List<Map<String, Object>> projects = new ArrayList<>();
        Map<String, Object> proj1 = new LinkedHashMap<>();
        proj1.put("id", UUID.randomUUID().toString());
        proj1.put("name", "Open Source CLI Tool");
        proj1.put("description", "Built a CLI tool for automating deployment workflows. 2K+ GitHub stars.");
        proj1.put("url", "github.com/johndoe/deploy-cli");
        projects.add(proj1);
        projectsData.put("entries", projects);
        sections.add(new Section(UUID.randomUUID().toString(), "projects", "Projects", 5, true, projectsData));

        return sections;
    }
}
