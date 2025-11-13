package com.resumify.requests;
//
//import com.resumify.model.CVData;
//import com.resumify.model.CVSettings;
import com.resumify.model.*;
import lombok.Data;

@Data
public class UpdateUserRequest {

    private CVData cvData;
    private CVSettings settings;
}
