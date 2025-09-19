package al.tourist.project.service;

import al.tourist.project.dto.PackageDTO;
import al.tourist.project.expection.ResourceNotFoundException;
import al.tourist.project.model.TelecomPackage;
import al.tourist.project.repository.PackageRepository;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PackageService {

    private final PackageRepository repo;
    private final ModelMapper mapper;

    public List<PackageDTO> list() {
        return repo.findAll(Sort.by(Sort.Direction.ASC, "id"))
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    public PackageDTO get(Long id) {
        TelecomPackage p = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Package not found"));
        return toDto(p);
    }

    public List<PackageDTO> listByType(String type) {
        return repo.findByTypeIgnoreCaseAndActiveTrue(type)
                .stream().sorted((a, b) -> a.getId().compareTo(b.getId()))
                .map(this::toDto).collect(Collectors.toList());
    }

    public PackageDTO create(PackageDTO dto) {
        TelecomPackage saved = repo.save(toEntity(dto));
        return toDto(saved);
    }

    public PackageDTO update(Long id, PackageDTO dto) {
        TelecomPackage e = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Package not found"));
        e.setName(dto.getName());
        e.setType(dto.getType());
        e.setDescription(dto.getDescription());
        e.setPrice(dto.getPrice());
//        e.setValidityDays(dto.getValidityDays());
        e.setDataAllowance(dto.getDataAllowance());
        e.setVoiceAllowance(dto.getVoiceAllowance());
        e.setSmsAllowance(dto.getSmsAllowance());
//        e.setActive(dto.isActive());
        return toDto(repo.save(e));
    }

    public void delete(Long id) {
        if (!repo.existsById(id)) throw new ResourceNotFoundException("Package not found");
        repo.deleteById(id);
    }

    private PackageDTO toDto(TelecomPackage p) { return mapper.map(p, PackageDTO.class); }
    private TelecomPackage toEntity(PackageDTO d) { return mapper.map(d, TelecomPackage.class); }
}
