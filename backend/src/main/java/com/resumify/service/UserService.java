package com.resumify.service;

import com.resumify.dto.UserDto;
import com.resumify.exeptions.AlreadyExistsException;
import com.resumify.exeptions.ResourceNotFoundException;
import com.resumify.model.User;
import com.resumify.repository.UserRepository;
import com.resumify.requests.RegisterRequest;
import com.resumify.requests.UpdateUserRequest;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final ModelMapper modelMapper;
    private final PasswordEncoder passwordEncoder;

    public UserDto createUser(RegisterRequest request) {
        User usr = Optional.of(request) //can be null
                .filter(user -> !userRepository.existsByEmail(request.getEmail())) //Checks that user is not in the database
                .map(req -> {
                    //Create the user
                    User user = new User();
                    user.setEmail(request.getEmail());
                    user.setPassword(passwordEncoder.encode(request.getPassword()));
                    return userRepository.save(user); // save user

                }).orElseThrow(() -> new AlreadyExistsException(request.getEmail() + " already exists"));

        return convertUserToDto(usr);
    }

    public UserDto getUserDetails(String id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User with id " + id + " does not exist"));
        return convertUserToDto(user);
    }


    private UserDto convertUserToDto(User user) {
        return modelMapper.map(user, UserDto.class);
    }


    public UserDto updateUser(UpdateUserRequest request, String userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User with id " + userId+ " does not exist"));

        // Update fields
        user.setCvData(request.getCvData());
        user.setSettings(request.getSettings());

        User updatedUser = userRepository.save(user);
        return convertUserToDto(updatedUser);
    }
}
