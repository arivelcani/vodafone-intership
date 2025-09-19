package al.tourist.project.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class TelecomPackage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String type; // MOBILE, INTERNET, TV, BUNDLE
    private String description;
    private Double price;
    private Integer validityDays;
    private String dataAllowance;
    private String voiceAllowance;
    private String smsAllowance;
    private boolean active = true;
}
