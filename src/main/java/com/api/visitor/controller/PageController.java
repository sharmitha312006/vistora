package com.api.visitor.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {

    @GetMapping("/")
    public String login(){
        return "index";
    }

    @GetMapping("/register")
    public String register(){
        return "register";
    }

    @GetMapping("/dashboard")
    public String dashboard(){
        return "dashboard";
    }

    @GetMapping("/visitors")
    public String visitors(){
        return "visitors";
    }

    @GetMapping("/add-visitor")
    public String addVisitor(){
        return "add-visitor";
    }

    @GetMapping("/edit-visitor")
    public String editVisitor(){
        return "edit-visitor";
    }

    @GetMapping("/my-visitors")
    public String myVisitors(){
        return "my-visitors";
    }

}