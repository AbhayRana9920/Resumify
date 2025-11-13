package com.resumify.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PersonalInfo {
    private String name;
    @JsonProperty("CVemail")
    private String CVemail; //email can be unique for each CV and does not have to be same as User email
    private String title;
    private String phone;
    private String location;
    private String linkedin;
    private String github;
    private String website;
}
