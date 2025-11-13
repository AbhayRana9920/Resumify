package com.resumify.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Project {
    private String id;
    private String title;
    private String description;
    private String techStack;
    private String link;
}
