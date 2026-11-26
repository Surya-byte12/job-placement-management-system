package com.jobplacement.mapper;

import com.jobplacement.dto.UserResponse;
import com.jobplacement.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface UserMapper {
    UserMapper INSTANCE = Mappers.getMapper(UserMapper.class);

    @Mapping(target = "role", expression = "java(user.getRole() != null ? user.getRole().name() : null)")
    @Mapping(target = "profilePictureUrl", ignore = true)
    UserResponse toResponse(User user);
}