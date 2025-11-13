package com.resumify.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Represents an education entry in the CV.
 * Includes details such as degree, institution, dates, GPA, and description.
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Education {
    private String id;
    private String degree;
    private String institution;
    private String fromDate;
    private String toDate;
    private String gpa;
    private String description;
}