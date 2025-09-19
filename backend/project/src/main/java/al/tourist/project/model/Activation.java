package al.tourist.project.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Activation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private User user;

    @ManyToOne
    private TelecomPackage telecomPackage;

    private LocalDateTime activationDate = LocalDateTime.now();
    private String activationMethod;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ActivationStatus status;
}