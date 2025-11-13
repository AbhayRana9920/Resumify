package com.resumify.dto;

import com.resumify.model.*;
import lombok.Data;

@Data
public class UserDto {
    private String id;
    private String email;
    private CVData cvData;
    private CVSettings settings;
}
