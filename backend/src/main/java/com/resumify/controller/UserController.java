package com.resumify.controller;

import com.resumify.dto.UserDto;
import com.resumify.exeptions.AlreadyExistsException;
import com.resumify.requests.RegisterRequest;
import com.resumify.requests.UpdateUserRequest;
import com.resumify.response.ApiResponse;
import com.resumify.security.user.AppUserDetails;
import com.resumify.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequiredArgsConstructor
@RestController
@RequestMapping("${api.prefix}/user")
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse> createUser(@RequestBody RegisterRequest request) {
        try {
            UserDto userResponseDto = userService.createUser(request);
            return ResponseEntity.ok(new ApiResponse("success", userResponseDto));
        } catch (AlreadyExistsException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(new ApiResponse(e.getMessage(), null));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse> getUser(@AuthenticationPrincipal AppUserDetails userDetails) {
        try {
            UserDto userResponseDto = userService.getUserDetails(userDetails.getId());
            return ResponseEntity.ok(new ApiResponse("success", userResponseDto));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ApiResponse("Unexpected error: " + e.getMessage(), null));
        }
    }

    @PutMapping("/me")
    public ResponseEntity<ApiResponse> updateUser(@AuthenticationPrincipal AppUserDetails userDetails, @RequestBody UpdateUserRequest request) {
        try {
            UserDto userResponseDto = userService.updateUser(request, userDetails.getId());
            return ResponseEntity.ok(new ApiResponse("success", userResponseDto));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ApiResponse("Unexpected error: " + e.getMessage(), null));
        }
    }


}
