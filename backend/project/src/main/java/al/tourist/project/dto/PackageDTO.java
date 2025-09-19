package al.tourist.project.dto;

import lombok.Data;

@Data
public class PackageDTO {
    private Long id;
    private String name;
    private String type;
    private String description;
    private Double price;
    private String dataAllowance;
    private String voiceAllowance;
    private String smsAllowance;
}
