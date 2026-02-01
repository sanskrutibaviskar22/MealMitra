package com.tiffinwala.Service;

import com.tiffinwala.Entity.Homemaker;
import com.tiffinwala.Entity.Menu;
import com.tiffinwala.Repository.HomemakerRepository;
import com.tiffinwala.Repository.MenuRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;   // ✅ ADDED
import java.util.List;

@Service
public class MenuService {

    private final MenuRepository menuRepo;
    private final HomemakerRepository homemakerRepo;

    public MenuService(MenuRepository menuRepo,
                       HomemakerRepository homemakerRepo) {
        this.menuRepo = menuRepo;
        this.homemakerRepo = homemakerRepo;
    }

    // ❗ EXISTING METHODS (unchanged)
    public Menu addMenu(String email, Menu menu) {

        Homemaker homemaker = homemakerRepo.findByUserEmail(email)
                .orElseThrow(() -> new RuntimeException("Homemaker not found"));

        menu.setHomemaker(homemaker);
        return menuRepo.save(menu);
    }

    public List<Menu> showMenu(){
        return menuRepo.findAll();
    }

    public Menu getMenuById(Long id){
        return menuRepo.findById(id).orElse(null);
    }

    // ================== ✅ ADDED METHODS ==================

    // ✅ Show only meals created in last 12 hours
    public List<Menu> showValidMenu() {
        LocalDateTime twelveHoursAgo = LocalDateTime.now().minusHours(12);
        return menuRepo.findByCreatedAtAfter(twelveHoursAgo);
    }

    // ✅ Delete meals older than 12 hours
    public void deleteExpiredMenus() {
        LocalDateTime expiryTime = LocalDateTime.now().minusHours(12);
        menuRepo.deleteByCreatedAtBefore(expiryTime);
    }
}
