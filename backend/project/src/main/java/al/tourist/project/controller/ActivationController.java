package al.tourist.project.controller;

import al.tourist.project.dto.ActivationRequestDTO;
import al.tourist.project.dto.ActivationResponseDTO;
import al.tourist.project.service.ActivationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/activations")
@RequiredArgsConstructor
public class ActivationController {

    private final ActivationService activationService;

    // Create activation (ACTIVE) if not already active
    @PostMapping
    public ResponseEntity<ActivationResponseDTO> activatePackage(@Valid @RequestBody ActivationRequestDTO request) {
        ActivationResponseDTO response = activationService.activatePackage(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<ActivationResponseDTO>> getAll() {
        return ResponseEntity.ok(activationService.getAll());
    }

    // list user's ACTIVE activations by phone ===
    @GetMapping("/user/{id}")
    public ResponseEntity<List<ActivationResponseDTO>> getByUserId(@PathVariable Long id) {
        return ResponseEntity.ok(activationService.getByUserId(id));
    }

    // deactivate an activation (mark INACTIVE) ===
    @PatchMapping("/{id}/deactivate")
    public ResponseEntity<Void> deactivate(@PathVariable Long id) {
        activationService.deactivate(id);
        return ResponseEntity.noContent().build();
    }
}
