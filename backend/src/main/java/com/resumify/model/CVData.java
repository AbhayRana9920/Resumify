package com.resumify.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CVData {

    private PersonalInfo personalInfo;

    private String summary;
    private List<Education> education;
    private List<Project> projects;
    private List<Experience> experience;
    private List<SkillCategory> skills;
    //private List<Achievement> achievements;
   // private List<Language> languages;
    //private List<String> interests;
}
