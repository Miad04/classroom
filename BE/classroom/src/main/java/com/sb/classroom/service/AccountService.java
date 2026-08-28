package com.sb.classroom.service;

import com.sb.classroom.dto.account.AccountResponse;
import com.sb.classroom.dto.account.UpdateRoleRequest;
import com.sb.classroom.dto.account.UpdateStatusRequest;
import com.sb.classroom.exception.ResourceNotFoundException;
import com.sb.classroom.mapper.AccountMapper;
import com.sb.classroom.model.Role;
import com.sb.classroom.model.User;
import com.sb.classroom.repository.RoleRepository;
import com.sb.classroom.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AccountService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final AccountMapper accountMapper;

    @Transactional(readOnly = true)
    public List<AccountResponse> getAllAccounts() {
        return accountMapper.toResponseList(userRepository.findAll());
    }

    @Transactional(readOnly = true)
    public AccountResponse getAccountById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User không tồn tại với ID: " + id));
        return accountMapper.toResponse(user);
    }

    @Transactional(readOnly = true)
    public AccountResponse getCurrentAccount(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User không tồn tại với username: " + username));
        return accountMapper.toResponse(user);
    }

    @Transactional
    public AccountResponse updateRoles(Long id, UpdateRoleRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User không tồn tại với ID: " + id));

        boolean isAdmin = user.getUserRoles().stream()
                .anyMatch(ur -> "ROLE_ADMIN".equals(ur.getRole().getName()));
        if (isAdmin || "admin".equalsIgnoreCase(user.getUsername())) {
            throw new IllegalArgumentException("Không thể chỉnh sửa quyền của tài khoản Admin hệ thống");
        }

        user.getUserRoles().clear();

        for (String roleName : request.roles()) {
            Role role = roleRepository.findByName(roleName)
                    .orElseThrow(() -> new ResourceNotFoundException("Role không tồn tại: " + roleName));
            user.addRole(role);
        }

        User savedUser = userRepository.save(user);
        return accountMapper.toResponse(savedUser);
    }

    @Transactional
    public AccountResponse updateStatus(Long id, UpdateStatusRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User không tồn tại với ID: " + id));

        boolean isAdmin = user.getUserRoles().stream()
                .anyMatch(ur -> "ROLE_ADMIN".equals(ur.getRole().getName()));
        if (isAdmin || "admin".equalsIgnoreCase(user.getUsername())) {
            throw new IllegalArgumentException("Không thể thay đổi trạng thái của tài khoản Admin hệ thống");
        }

        try {
            User.UserStatus newStatus = User.UserStatus.valueOf(request.status().toUpperCase());
            user.setStatus(newStatus);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Status không hợp lệ: " + request.status());
        }

        User savedUser = userRepository.save(user);
        return accountMapper.toResponse(savedUser);
    }
}
