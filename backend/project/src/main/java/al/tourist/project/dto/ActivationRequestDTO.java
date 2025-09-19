package al.tourist.project.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Email;
import lombok.Data;

@Data
public class ActivationRequestDTO {
    @NotBlank private String name;
    @NotBlank private String surname;
    @Email private String email;
    @NotBlank private String phone;
    @NotBlank private String packageId;
}
