package me.study.ourgroundback.repository;

import me.study.ourgroundback.domain.User;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.Optional;

@Mapper
public interface UserMapper {
    void insert(User user);
    Optional<User> findByEmail(@Param("email") String email);
}
