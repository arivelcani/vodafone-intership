package al.tourist.project.repository;

import al.tourist.project.model.TelecomPackage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PackageRepository extends JpaRepository<TelecomPackage, Long> {
    List<TelecomPackage> findByTypeIgnoreCaseAndActiveTrue(String type);
}
