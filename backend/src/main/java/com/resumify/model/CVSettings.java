package com.resumify.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CVSettings {
    private String cvTheme;
    private boolean showProjects;
    private boolean showExperience;
    private boolean showAchievements;
    private boolean showLanguages;
    private boolean showSkills;
}