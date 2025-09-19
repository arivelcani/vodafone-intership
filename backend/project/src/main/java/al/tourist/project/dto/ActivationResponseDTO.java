package al.tourist.project.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActivationResponseDTO {
    private Long activationId;
    private String customerName;
    private String packageName;
    private LocalDateTime activationDate;
    private String message;
    private String status;

    public ActivationResponseDTO(Long activationId, String customerName, String packageName,LocalDateTime activationDate,String message) {
        this.activationId = activationId;
        this.customerName = customerName;
        this.packageName = packageName;
        this.activationDate = activationDate;
        this.message = message;
    }
}
