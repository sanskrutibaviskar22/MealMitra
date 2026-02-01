package com.tiffinwala.Controller;

import com.tiffinwala.Entity.Menu;
import com.tiffinwala.Service.MenuService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/homemaker")
public class MenuController {

    private final MenuService menuService;

    public MenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    // ❗ EXISTING (unchanged)
    @PostMapping("/menu")
    public Menu addMenu(@RequestBody Menu menu, Authentication auth) {
        String email = auth.getName(); // from JWT
        return menuService.addMenu(email, menu);
    }

    // ❗ EXISTING (unchanged)
    @GetMapping("/menu")
    public List<Menu> showMenu(){
        return menuService.showMenu();
    }

    // ❗ EXISTING (unchanged)
    @GetMapping("/menu/{id}")
    public Menu showMenuById(@PathVariable Long id){
        return menuService.getMenuById(id);
    }

    // ================== ✅ ADDED ==================

    // ✅ Get only meals created in last 12 hours
    @GetMapping("/menu/valid")
    public List<Menu> showValidMenu() {
        return menuService.showValidMenu();
    }
}
