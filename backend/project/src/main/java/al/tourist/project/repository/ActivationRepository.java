package al.tourist.project.repository;

import al.tourist.project.model.Activation;
import al.tourist.project.model.ActivationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ActivationRepository extends JpaRepository<Activation, Long> {

    boolean existsByUserIdAndTelecomPackageIdAndStatus(Long userId, Long telecomPackageId, ActivationStatus status);

}
