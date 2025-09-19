package al.tourist.project.service;

import al.tourist.project.dto.ActivationRequestDTO;
import al.tourist.project.dto.ActivationResponseDTO;
import al.tourist.project.expection.ResourceNotFoundException;
import al.tourist.project.model.Activation;
import al.tourist.project.model.ActivationStatus;
import al.tourist.project.model.TelecomPackage;
import al.tourist.project.model.User;
import al.tourist.project.repository.ActivationRepository;
import al.tourist.project.repository.PackageRepository;
import al.tourist.project.repository.UserRepository;
import al.tourist.project.util.PhoneNumUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ActivationService {

    private final ActivationRepository activationRepository;
    private final PackageRepository packageRepository;
    private final UserRepository userRepository;

    @Transactional
    public ActivationResponseDTO activatePackage(ActivationRequestDTO request) {
        String normalizedPhone = PhoneNumUtil.normalize(request.getPhone());

        User user = userRepository.findByPhone(normalizedPhone).orElse(null);
        if (user == null) {
            user = new User();
            user.setName(request.getName());
            user.setSurname(request.getSurname());
            user.setEmail(request.getEmail());
            user.setPhone(normalizedPhone);
            user = userRepository.save(user);
        }

        // Load package (or 404)
        Long pkgId = Long.valueOf(request.getPackageId());
        TelecomPackage telecomPackage = packageRepository.findById(pkgId)
                .orElseThrow(() -> new ResourceNotFoundException("Package not found"));

        // Prevent duplicate ACTIVE activation for same user+package
        boolean alreadyActive = activationRepository
                .existsByUserIdAndTelecomPackageIdAndStatus(
                        user.getId(),
                        telecomPackage.getId(),
                        ActivationStatus.ACTIVATED
                );
        if (alreadyActive) {
            throw new IllegalStateException("This package is already active for this user");
        }

        // Create activation
        Activation activation = new Activation();
        activation.setUser(user);
        activation.setTelecomPackage(telecomPackage);
        activation.setActivationDate(LocalDateTime.now());
        activation.setActivationMethod("ONLINE");
        activation.setStatus(ActivationStatus.ACTIVATED);

        Activation saved = activationRepository.save(activation);

        // Build response DTO
        ActivationResponseDTO resp = new ActivationResponseDTO();
        resp.setActivationId(saved.getId());
        resp.setCustomerName(user.getName() + " " + user.getSurname());
        resp.setPackageName(telecomPackage.getName());
        resp.setActivationDate(saved.getActivationDate());
        resp.setMessage("Your package has been activated successfully");
        resp.setStatus(saved.getStatus().name());
        return resp;
    }

    @Transactional(readOnly = true)
    public List<ActivationResponseDTO> getAll() {
        List<Activation> list = activationRepository.findAll();
        List<ActivationResponseDTO> out = new ArrayList<>();

        for (Activation a : list) {
            ActivationResponseDTO dto = new ActivationResponseDTO();
            dto.setActivationId(a.getId());
            dto.setCustomerName(a.getUser().getName() + " " + a.getUser().getSurname());
            dto.setPackageName(a.getTelecomPackage().getName());
            dto.setActivationDate(a.getActivationDate());
            dto.setMessage("Found");
            dto.setStatus(a.getStatus().name());
            out.add(dto);
        }

        return out;
    }

    @Transactional(readOnly = true)
    public List<ActivationResponseDTO> getByUserId(Long userId) {
        List<Activation> list = activationRepository.findAll();
        List<ActivationResponseDTO> out = new ArrayList<>();

        for (Activation a : list) {
            if (a.getUser() != null && a.getUser().getId().equals(userId)) {
                ActivationResponseDTO dto = new ActivationResponseDTO();
                dto.setActivationId(a.getId());
                dto.setCustomerName(a.getUser().getName() + " " + a.getUser().getSurname());
                dto.setPackageName(a.getTelecomPackage().getName());
                dto.setActivationDate(a.getActivationDate());
                dto.setMessage("Found");
                dto.setStatus(a.getStatus().name());
                out.add(dto);
            }
        }

        return out;
    }

    @Transactional
    public void deactivate(Long id) {
        Activation a = activationRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Activation not found"));

        a.setStatus(ActivationStatus.INACTIVE);
        activationRepository.save(a);
    }
}
