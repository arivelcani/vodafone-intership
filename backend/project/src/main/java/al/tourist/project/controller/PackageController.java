package al.tourist.project.controller;

import al.tourist.project.dto.PackageDTO;
import al.tourist.project.service.PackageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packages")
@RequiredArgsConstructor
public class PackageController {

    private final PackageService svc;

    @GetMapping
    public ResponseEntity<List<PackageDTO>> list() {
        return ResponseEntity.ok(svc.list());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PackageDTO> get(@PathVariable Long id) {
        return ResponseEntity.ok(svc.get(id));
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<PackageDTO>> listByType(@PathVariable String type) {
        return ResponseEntity.ok(svc.listByType(type));
    }

    @PostMapping
    public ResponseEntity<PackageDTO> create(@RequestBody PackageDTO dto) {
        return ResponseEntity.ok(svc.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PackageDTO> update(@PathVariable Long id, @RequestBody PackageDTO dto) {
        return ResponseEntity.ok(svc.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        svc.delete(id);
        return ResponseEntity.noContent().build();
    }
}
