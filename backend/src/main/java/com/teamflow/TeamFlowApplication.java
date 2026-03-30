package com.teamflow;

import com.teamflow.model.Role;
import com.teamflow.model.User;
import com.teamflow.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class TeamFlowApplication {

    public static void main(String[] args) {
        SpringApplication.run(TeamFlowApplication.class, args);
    }

    @Bean
    public CommandLineRunner loadData(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByEmail("admin@teamflow.com").isEmpty()) {
                User admin = new User(
                        "System Admin",
                        "admin@teamflow.com",
                        passwordEncoder.encode("admin123"),
                        Role.ADMIN
                );
                userRepository.save(admin);
                System.out.println("Default Admin seeded: admin@teamflow.com / admin123");
            }
        };
    }
}
