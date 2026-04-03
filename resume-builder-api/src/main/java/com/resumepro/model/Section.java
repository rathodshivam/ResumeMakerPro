package com.resumepro.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Section {
    private String id;
    private String type;
    private String title;
    private int order;
    private boolean visible;
    private Map<String, Object> data;
}
