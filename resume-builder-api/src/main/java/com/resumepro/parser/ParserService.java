package com.resumepro.parser;

import com.resumepro.model.Section;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

@Service
public class ParserService {

    /**
     * Parse an uploaded resume file (PDF or DOCX) into structured sections.
     * Currently returns dummy data with realistic structure.
     * TODO: Integrate Apache POI for DOCX and PDFBox for PDF parsing.
     */
    public List<Section> parseResumeFile(MultipartFile file) {
        String filename = file.getOriginalFilename();
        // For now, return structured dummy data
        // In production, we would:
        // 1. Detect file type (PDF vs DOCX)
        // 2. Extract raw text
        // 3. Use NLP/regex patterns to identify sections
        // 4. Structure into our Section model
        return generateParsedSections("Parsed from: " + filename);
    }

    /**
     * Simulate parsing a LinkedIn profile URL.
     * In production, this would use LinkedIn's OAuth API or a scraping service.
     */
    public List<Section> parseLinkedIn(String profileUrl) {
        return generateParsedSections("LinkedIn Import");
    }

    /**
     * Simulate parsing a Naukri profile.
     * In production, this would use Naukri's API or authenticated scraping.
     */
    public List<Section> parseNaukri(String profileUrl) {
        return generateParsedSections("Naukri Import");
    }

    /**
     * Simulate parsing a portfolio website.
     * In production, this would scrape the portfolio URL and extract relevant info.
     */
    public List<Section> parsePortfolio(String portfolioUrl) {
        return generateParsedSections("Portfolio Import");
    }

    private List<Section> generateParsedSections(String source) {
        List<Section> sections = new ArrayList<>();

        // Personal Info
        Map<String, Object> personalData = new LinkedHashMap<>();
        personalData.put("fullName", "Alex Johnson");
        personalData.put("jobTitle", "Full Stack Developer");
        personalData.put("email", "alex.johnson@email.com");
        personalData.put("phone", "+1 (555) 987-6543");
        personalData.put("location", "New York, NY");
        personalData.put("linkedin", "linkedin.com/in/alexjohnson");
        personalData.put("website", "alexjohnson.dev");
        sections.add(new Section(UUID.randomUUID().toString(), "personal-info", "Personal Information", 0, true, personalData));

        // Summary
        Map<String, Object> summaryData = new LinkedHashMap<>();
        summaryData.put("text", "Full Stack Developer with 5+ years of experience building modern web applications. Proficient in React, Angular, Node.js, and cloud technologies. Passionate about creating intuitive user experiences and writing maintainable code. Imported from " + source + ".");
        sections.add(new Section(UUID.randomUUID().toString(), "summary", "Professional Summary", 1, true, summaryData));

        // Experience
        Map<String, Object> expData = new LinkedHashMap<>();
        List<Map<String, Object>> experiences = new ArrayList<>();

        Map<String, Object> exp1 = new LinkedHashMap<>();
        exp1.put("id", UUID.randomUUID().toString());
        exp1.put("jobTitle", "Full Stack Developer");
        exp1.put("company", "Digital Dynamics");
        exp1.put("location", "New York, NY");
        exp1.put("startDate", "2021-06");
        exp1.put("endDate", "");
        exp1.put("current", true);
        exp1.put("description", "• Architected and built a SaaS platform handling 100K+ monthly active users\n• Implemented GraphQL API layer reducing frontend data fetching complexity by 60%\n• Led migration from monolith to microservices, improving deployment frequency 5x");
        experiences.add(exp1);

        Map<String, Object> exp2 = new LinkedHashMap<>();
        exp2.put("id", UUID.randomUUID().toString());
        exp2.put("jobTitle", "Frontend Developer");
        exp2.put("company", "WebCraft Studios");
        exp2.put("location", "Brooklyn, NY");
        exp2.put("startDate", "2019-01");
        exp2.put("endDate", "2021-05");
        exp2.put("current", false);
        exp2.put("description", "• Developed responsive web applications using React and TypeScript\n• Built component library used across 8 internal projects\n• Improved Lighthouse performance scores from 45 to 92");
        experiences.add(exp2);

        expData.put("entries", experiences);
        sections.add(new Section(UUID.randomUUID().toString(), "experience", "Work Experience", 2, true, expData));

        // Education
        Map<String, Object> eduData = new LinkedHashMap<>();
        List<Map<String, Object>> educations = new ArrayList<>();
        Map<String, Object> edu1 = new LinkedHashMap<>();
        edu1.put("id", UUID.randomUUID().toString());
        edu1.put("degree", "Master of Science in Computer Science");
        edu1.put("institution", "Columbia University");
        edu1.put("location", "New York, NY");
        edu1.put("startDate", "2017-09");
        edu1.put("endDate", "2019-05");
        edu1.put("gpa", "3.9");
        edu1.put("description", "Specialization in Machine Learning • Teaching Assistant for Web Development");
        educations.add(edu1);
        eduData.put("entries", educations);
        sections.add(new Section(UUID.randomUUID().toString(), "education", "Education", 3, true, eduData));

        // Skills
        Map<String, Object> skillsData = new LinkedHashMap<>();
        List<Map<String, Object>> skills = new ArrayList<>();
        skills.add(Map.of("name", "React / Next.js", "level", "expert"));
        skills.add(Map.of("name", "Angular", "level", "advanced"));
        skills.add(Map.of("name", "TypeScript", "level", "expert"));
        skills.add(Map.of("name", "Node.js / Express", "level", "advanced"));
        skills.add(Map.of("name", "Python / Django", "level", "intermediate"));
        skills.add(Map.of("name", "AWS", "level", "advanced"));
        skills.add(Map.of("name", "Docker", "level", "advanced"));
        skills.add(Map.of("name", "GraphQL", "level", "advanced"));
        skillsData.put("entries", skills);
        sections.add(new Section(UUID.randomUUID().toString(), "skills", "Skills", 4, true, skillsData));

        return sections;
    }
}
