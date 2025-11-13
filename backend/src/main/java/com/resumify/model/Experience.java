package com.resumify.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Experience {
    private String id;
    private String name;
    private String description;
    private String skills;
    private String link;
    private String company;
    private String role;
    private String fromDate;
    private String toDate;
}