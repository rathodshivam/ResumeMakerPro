package com.resumepro.dto;

import com.resumepro.model.DesignSettings;
import com.resumepro.model.Section;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.List;

@Data
public class ResumeRequest {
    @NotBlank(message = "Resume name is required")
    private String name;

    @NotBlank(message = "Template ID is required")
    private String templateId;

    private DesignSettings design;
    private List<Section> sections;
}
