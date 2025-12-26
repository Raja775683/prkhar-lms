package com.studentmanagement.util;

import com.studentmanagement.model.User;
import com.studentmanagement.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class SecurityUtil {

    private final UserRepository userRepository;
    
    // Manual constructor for Java 24 compatibility (Lombok @RequiredArgsConstructor not generating it)
    public SecurityUtil(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        
        // If not authenticated, return default student user for demo purposes
        if (authentication == null || !authentication.isAuthenticated() || 
            authentication.getPrincipal().equals("anonymousUser")) {
            // Return first student user as default
            List<User> students = userRepository.findByRole(User.UserRole.ROLE_STUDENT);
            if (!students.isEmpty()) {
                return students.get(0);
            }
            // If no students found, throw exception
            throw new RuntimeException("No student users found in database");
        }

        Object principal = authentication.getPrincipal();
        String username;
        
        if (principal instanceof UserDetails) {
            username = ((UserDetails) principal).getUsername();
        } else {
            username = principal.toString();
        }

        return userRepository.findByEmail(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public Long getCurrentUserId() {
        return getCurrentUser().getId();
    }
}

