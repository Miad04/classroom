package com.sb.classroom.mapper;

import com.sb.classroom.dto.account.AccountResponse;
import com.sb.classroom.model.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface AccountMapper {

    @Mapping(target = "roles", expression = "java(user.getRoleNames())")
    AccountResponse toResponse(User user);

    List<AccountResponse> toResponseList(List<User> users);
}
