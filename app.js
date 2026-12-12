// Dictionary of laptop & PC components, keyed by component category.
const linhKien = {
  cpu: {
    ten: "CPU (Vi xử lý)",
    moTa: "Bộ não của máy tính, thực hiện các phép tính và điều phối mọi thao tác.",
    thuongSo: ["Intel", "AMD", "Apple", "Qualcomm"],
    viDu: [
      "Intel Core Ultra 7 265K",
      "Intel Core i5-14400F",
      "AMD Ryzen 7 9800X3D",
      "AMD Ryzen 5 7600",
      "Apple M4 Pro",
      "Qualcomm Snapdragon X Elite"
    ],
    luY: "Số nhân/luồng và xung nhịp ảnh hưởng trực tiếp đến hiệu năng đa nhiệm và chơi game."
  },
  gpu: {
    ten: "GPU (Card đồ họa)",
    moTa: "Xử lý hình ảnh, game, dựng video; card rời mạnh hơn iGPU tích hợp trên CPU.",
    thuongSo: ["NVIDIA", "AMD", "Intel"],
    viDu: [
      "NVIDIA GeForce RTX 5070",
      "NVIDIA GeForce RTX 4060 Laptop",
      "AMD Radeon RX 9070 XT",
      "AMD Radeon 780M (iGPU)",
      "Intel Arc B580",
      "Intel Arc 140V (iGPU)"
    ],
    luY: "Với laptop, TGP (công suất) của GPU quan trọng không kém tên model — cùng một RTX 4060 có thể chênh lệch hiệu năng lớn giữa các máy.",
    phanLoai: ["iGPU (tích hợp)", "dGPU (rời)"]
  },
  ram: {
    ten: "RAM (Bộ nhớ tạm)",
    moTa: "Bộ nhớ ngắn hạn lưu dữ liệu đang chạy; càng nhiều RAM càng tốt cho đa nhiệm.",
    thuongSo: ["Corsair", "G.Skill", "Kingston", "Crucial", "Samsung", "SK Hynix"],
    viDu: [
      "DDR5-5600 16GB (2x8GB)",
      "DDR5-6000 CL30 32GB (2x16GB)",
      "SO-DIMM DDR5-5600 16GB (laptop)",
      "LPDDR5X 32GB (hàn trên bo mạch)",
      "DDR4-3200 16GB (2x8GB)"
    ],
    luY: "Laptop mỏng nhẹ thường hàn chết RAM (LPDDR5X) nên không nâng cấp được — hãy kiểm tra trước khi mua.",
    thongSo: ["Thế hệ (DDR4/DDR5)", "Dung lượng", "Bus (MHz)", "Độ trễ CAS (CL)", "SO-DIMM vs DIMM"]
  },
  mainboard: {
    ten: "Mainboard (Bo mạch chủ)",
    moTa: "Bo mạch kết nối tất cả linh kiện; socket và chipset quyết định CPU tương thích.",
    thuongSo: ["ASUS", "MSI", "Gigabyte", "ASRock"],
    viDu: [
      "ATX - Intel Z890",
      "mATX - AMD B650M",
      "ITX - AMD X870E",
      "Mainboard laptop (theo máy, khó thay thế)"
    ],
    luY: "Desktop dùng chuẩn ATX/mATX/ITX; main laptop là thiết kế riêng theo từng dòng máy.",
    thongSo: ["Socket (LGA1851, AM5...)", "Chipset", "Kích thước (ATX/mATX/ITX)", "Số khe RAM/M.2"]
  },
  ssd: {
    ten: "SSD / Ổ cứng",
    moTa: "Lưu trữ dữ liệu, hệ điều hành; SSD nhanh hơn HDD truyền thống rất nhiều.",
    thuongSo: ["Samsung", "WD", "Crucial", "Kingston", "SK Hynix"],
    viDu: [
      "NVMe Gen4 1TB (Samsung 990 Pro)",
      "NVMe Gen5 2TB",
      "SATA SSD 1TB 2.5\"",
      "HDD 2TB 7200RPM (legacy)",
      "eMMC / UFS (máy giá rẻ)"
    ],
    luY: "Chuẩn NVMe M.2 phổ biến nhất hiện nay; Gen4 đủ dùng, Gen5 chỉ cần cho workload nặng.",
    thongSo: ["Giao tiếp (NVMe/SATA)", "Thế hệ PCIe (Gen3/4/5)", "Dung lượng", "Tốc độ đọc/ghi"]
  },
  psu: {
    ten: "PSU (Nguồn máy tính)",
    moTa: "Cấp điện cho toàn bộ hệ thống desktop; laptop dùng adapter (sạc) riêng.",
    thuongSo: ["Corsair", "Seasonic", "be quiet!", "EVGA", "Cooler Master"],
    viDu: [
      "850W 80 Plus Gold Full Modular",
      "750W 80 Plus Bronze",
      "Adapter USB-C 100W (laptop)",
      "Adapter barrel 19V 130W (gaming laptop)"
    ],
    luY: "Chọn công suất PSU dư ~20-30% so với tổng tải để chạy ổn định và bền.",
    thongSo: ["Công suất (W)", "Chuẩn 80 Plus", "Modular/Semi/Non-modular"]
  },
  case: {
    ten: "Case (Vỏ máy)",
    moTa: "Vỏ chứa linh kiện desktop; laptop có vỏ liền khối theo thiết kế hãng.",
    thuongSo: ["NZXT", "Lian Li", "Fractal Design", "Corsair", "Deepcool"],
    viDu: ["Mid-Tower ATX", "Mini-ITX Cube", "Full-Tower E-ATX"],
    luY: "Kiểm tra khả năng tương thích: kích thước main, chiều dài GPU, height tản nhiệt.",
    thongSo: ["Chuẩn hỗ trợ (ATX/mATX/ITX)", "Số quạt lắp được", "Khe tản AIO"]
  },
  cooler: {
    ten: "Tản nhiệt",
    moTa: "Giữ CPU/GPU mát để duy trì hiệu năng, tránh throttling.",
    thuongSo: ["Noctua", "Arctic", "be quiet!", "Deepcool", "Corsair"],
    viDu: [
      "Tản khí đôi tháp (Noctua NH-D15)",
      "AIO 240mm / 360mm nước",
      "Tản hơi (vapor chamber) trong laptop",
      "Quạt case 120mm / 140mm"
    ],
    luY: "Laptop phụ thuộc thiết kế tản sẵn có; gaming laptop mỏng thường ồn và nóng hơn.",
    thongSo: ["TDP giải nhiệt", "Socket tương thích", "Độ ồn (dBA)"]
  },
  display: {
    ten: "Màn hình",
    moTa: "Thành phần hiển thị; trên laptop thường khó/không nâng cấp được.",
    thuongSo: ["Samsung", "LG", "Dell", "ASUS", "BenQ"],
    viDu: [
      "OLED 2.8K 120Hz (laptop cao cấp)",
      "IPS FHD 144Hz (gaming)",
      "Mini-LED 4K 160Hz",
      "TN/FHD 60Hz (máy văn phòng cũ)"
    ],
    luY: "Tấm nền IPS/OLED/TN và tần số quét là hai yếu tố cảm nhận rõ nhất khi sử dụng.",
    thongSo: ["Độ phân giải", "Tấm nền", "Tần số quét", "Độ phủ màu (sRGB/DCI-P3)"]
  },
  battery: {
    ten: "Pin (Laptop)",
    moTa: "Cung cấp năng lượng khi di động; chai theo thời gian và chu kỳ sạc.",
    thuongSo: ["Apple", "Dell", "Lenovo", "ASUS", "HP"],
    viDu: ["Li-Po 75Wh (ultrabook)", "Li-Ion 99.9Wh (giới hạn hàng không)", "Pin 4 cell 52.5Wh"],
    luY: "Dung lượng Wh càng cao càng lâu pin, nhưng gaming laptop vẫn hao pin do CPU/GPU mạnh.",
    thongSo: ["Dung lượng (Wh)", "Chu kỳ sạc", "Sạc nhanh (W)"]
  },
  keyboard: {
    ten: "Bàn phím & Touchpad",
    moTa: "Thiết bị nhập liệu chính; trên laptop là cụm liền máy.",
    thuongSo: ["Logitech", "Razer", "Keychron", "SteelSeries"],
    viDu: ["Mechanical hot-swap (desktop)", "Membrane laptop", "Trackpoint + touchpad (ThinkPad)"],
    luY: "Laptop doanh nghiệp (ThinkPad, EliteBook) nổi tiếng về trải nghiệm gõ.",
    thongSo: ["Switch", "Layout", "RGB", "Hành trình phím"]
  },
  wireless: {
    ten: "WiFi & Bluetooth",
    moTa: "Module kết nối không dây, thường là card M.2 CNVio/NGFF.",
    thuongSo: ["Intel", "MediaTek", "Qualcomm", "Broadcom"],
    viDu: ["Intel Wi-Fi 7 BE200", "MediaTek MT7925 Wi-Fi 7", "Wi-Fi 6E AX211"],
    luY: "Có thể thay card WiFi trên nhiều laptop/desktop; một số máy Apple hàn chết.",
    thongSo: ["Chuẩn WiFi (6/6E/7)", "Bluetooth (5.3/5.4)", "Anten 2x2/2x2 MU-MIMO"]
  }
};

// Common suffixes and related model-name labels. Meanings can vary by generation.
const suffixes = [
  { maker: "AMD", family: "Ryzen laptop CPUs", label: "U", kind: "Suffix", meaning: "Usually an efficient thin-and-light laptop processor class. Exact power limits depend on the chip and laptop." },
  { maker: "AMD", family: "Ryzen laptop CPUs", label: "HS", kind: "Suffix", meaning: "A performance-oriented mobile processor class designed for relatively slim systems. It is not a fixed wattage guarantee." },
  { maker: "AMD", family: "Ryzen laptop CPUs", label: "H", kind: "Suffix", meaning: "A higher-performance mobile processor class, generally used in performance laptops." },
  { maker: "AMD", family: "Ryzen laptop CPUs", label: "HX", kind: "Suffix", meaning: "An enthusiast/high-performance mobile class. Some HX chips use a desktop-derived design; check the individual model." },
  { maker: "AMD", family: "Ryzen laptop CPUs", label: "PRO", kind: "Label", meaning: "Business-focused features such as manageability and security. It is a product designation, not a power class." },
  { maker: "AMD", family: "Ryzen AI laptop CPUs", label: "AI", kind: "Family label", meaning: "Identifies AMD's Ryzen AI branding and chips with an NPU in applicable generations; it does not by itself specify performance." },
  { maker: "AMD", family: "Older / desktop Ryzen", label: "G", kind: "Suffix", meaning: "Historically used for Ryzen processors with integrated Radeon graphics, especially desktop models. Check the exact generation and product." },
  { maker: "AMD", family: "Older / desktop Ryzen", label: "GE", kind: "Suffix", meaning: "Historically denoted a lower-power desktop APU variant. It is not a common current laptop suffix." },
  { maker: "AMD", family: "Desktop Ryzen", label: "X", kind: "Suffix", meaning: "Often marks a higher-clocked desktop variant. It does not have one universal meaning across AMD product families." },
  { maker: "AMD", family: "Desktop Ryzen", label: "X3D", kind: "Suffix", meaning: "Marks a processor with 3D V-Cache. Primarily a desktop gaming designation, not a laptop power class." },
  { maker: "AMD", family: "Desktop Ryzen", label: "XT", kind: "Suffix", meaning: "Used on some refreshed desktop Ryzen models; meaning and availability depend on the product generation." },
  { maker: "AMD", family: "Radeon graphics", label: "M", kind: "Legacy suffix", meaning: "Used in older Radeon mobile GPU names to indicate a mobile part. Not a consistent suffix in current naming." },
  { maker: "AMD", family: "Radeon graphics", label: "XT", kind: "Suffix", meaning: "Can identify a faster variant in some Radeon GPU families. It does not imply one fixed performance increase." },
  { maker: "AMD", family: "Radeon graphics", label: "PRO", kind: "Label", meaning: "Professional graphics product branding; features and certification vary by model." },

  { maker: "Intel", family: "Core / Core Ultra laptop CPUs", label: "U", kind: "Suffix", meaning: "Generally identifies an efficiency-oriented laptop processor. Power and performance differ by generation and laptop design." },
  { maker: "Intel", family: "Core laptop CPUs", label: "P", kind: "Suffix", meaning: "Used for performance-oriented processors in thin-and-light laptops, notably in certain 12th- and 13th-gen Core families." },
  { maker: "Intel", family: "Core / Core Ultra laptop CPUs", label: "H", kind: "Suffix", meaning: "Higher-performance laptop processor class, commonly used in performance and creator laptops." },
  { maker: "Intel", family: "Core / Core Ultra laptop CPUs", label: "HX", kind: "Suffix", meaning: "High-performance laptop class, often based on desktop-class silicon and used in gaming/workstation laptops." },
  { maker: "Intel", family: "Core laptop CPUs", label: "HK", kind: "Legacy suffix", meaning: "An H-class mobile processor with an unlocked multiplier in older Intel naming." },
  { maker: "Intel", family: "Core laptop CPUs", label: "HQ", kind: "Legacy suffix", meaning: "Older high-performance quad-core mobile designation." },
  { maker: "Intel", family: "Core laptop CPUs", label: "Y", kind: "Legacy suffix", meaning: "Older designation for very-low-power mobile processors." },
  { maker: "Intel", family: "Core laptop CPUs", label: "M", kind: "Legacy suffix", meaning: "Used on older mobile processors; exact meaning depended on the generation." },
  { maker: "Intel", family: "Core desktop CPUs", label: "K", kind: "Suffix", meaning: "Unlocked desktop processor, generally permitting CPU overclocking on supported platforms. Not a laptop power class." },
  { maker: "Intel", family: "Core desktop CPUs", label: "F", kind: "Suffix", meaning: "Usually indicates that the processor lacks enabled integrated graphics and needs a discrete graphics solution. Verify the model's specifications." },
  { maker: "Intel", family: "Core desktop CPUs", label: "KF", kind: "Suffix", meaning: "Typically combines the unlocked K designation with F (no enabled integrated graphics). Desktop designation." },
  { maker: "Intel", family: "Core desktop CPUs", label: "T", kind: "Suffix", meaning: "A lower-power desktop processor class. It does not denote a laptop processor." },
  { maker: "Intel", family: "Core / Core Ultra", label: "5 / 7 / 9", kind: "Tier number", meaning: "Product tier within a family, not a suffix or direct performance guarantee. Compare full model numbers and generation." },
  { maker: "Intel", family: "Core Ultra", label: "V", kind: "Series marker", meaning: "Used in Lunar Lake model numbers such as Core Ultra 7 258V. It identifies that series, not a general-purpose suffix meaning." },
  { maker: "Intel", family: "Core desktop CPUs", label: "X / XE", kind: "Legacy suffix", meaning: "Used for certain high-end desktop and workstation processors; not a current general laptop power-class label." },
  { maker: "Intel", family: "Intel graphics", label: "Arc", kind: "Brand", meaning: "Intel's graphics brand, used for discrete GPUs and some integrated graphics. It is a brand name, not a chip suffix." },
  { maker: "Intel", family: "Intel graphics", label: "Xe / Xe-LP / Xe-LPG / Xe-HPG", kind: "Architecture label", meaning: "Graphics architecture or product-family terms. These describe graphics technology, not CPU model suffixes." },

  { maker: "NVIDIA", family: "GeForce laptop GPUs", label: "Laptop GPU", kind: "Product label", meaning: "Identifies the notebook version. Its power limit (TGP), cooling, and laptop configuration can cause large performance differences." },
  { maker: "NVIDIA", family: "GeForce laptop GPUs", label: "Max-Q", kind: "Design label", meaning: "NVIDIA branding for efficiency-focused laptop designs and technologies. It is not a separate GPU tier or a single fixed wattage." },
  { maker: "NVIDIA", family: "GeForce GPUs", label: "Ti", kind: "Suffix", meaning: "Usually indicates a higher-performance variant within a GPU family; the size of the difference varies by generation and laptop." },
  { maker: "NVIDIA", family: "GeForce GPUs", label: "SUPER", kind: "Suffix", meaning: "Used for refreshed GeForce GPU variants in selected generations. Availability and performance uplift vary." },
  { maker: "NVIDIA", family: "GeForce GPUs", label: "M / MX", kind: "Legacy label", meaning: "M marked older mobile GPUs; MX branded entry-level discrete laptop graphics. These are not the standard naming pattern for current RTX laptop GPUs." },
  { maker: "NVIDIA", family: "GeForce GPUs", label: "RTX / GTX", kind: "Brand", meaning: "GeForce product-family branding, not a suffix. RTX generations include dedicated ray-tracing hardware; features vary by model." },

  { maker: "Apple", family: "Apple silicon", label: "Pro", kind: "Tier label", meaning: "Higher-tier Apple silicon with more resources than the base chip, typically including more CPU/GPU capability and memory bandwidth." },
  { maker: "Apple", family: "Apple silicon", label: "Max", kind: "Tier label", meaning: "Higher-end Apple silicon tier, generally offering more GPU capability and memory bandwidth than Pro." },
  { maker: "Apple", family: "Apple silicon", label: "Ultra", kind: "Tier label", meaning: "Top workstation-oriented tier in some Apple silicon generations; historically formed by combining two Max dies. Check the specific generation." },
  { maker: "Apple", family: "Apple silicon", label: "M-series number", kind: "Family and generation", meaning: "The M family name and number identify a chip family/generation (for example, M3). It is not a suffix; capability varies by model and configuration." },

  { maker: "Qualcomm", family: "Snapdragon X laptop processors", label: "X Elite", kind: "Tier label", meaning: "Higher-tier Snapdragon X laptop processor branding. Compare the full SKU for core configuration and clocks." },
  { maker: "Qualcomm", family: "Snapdragon X laptop processors", label: "X Plus", kind: "Tier label", meaning: "Snapdragon X laptop processor tier. Exact core counts and performance depend on the SKU and generation." },
  { maker: "Qualcomm", family: "Snapdragon X laptop processors", label: "X1E / X1P", kind: "Model prefix", meaning: "Prefixes used in Snapdragon X Elite and X Plus model numbers. They identify product families, not a universal technical suffix definition." },
  { maker: "Qualcomm", family: "Snapdragon X laptop processors", label: "PRO", kind: "Platform label", meaning: "Commercial/business platform branding on applicable Snapdragon laptop processors; check the particular model for included features." }
];

const search = document.querySelector("#search");
const typeFilter = document.querySelector("#type-filter");
const chipList = document.querySelector("#chip-list");
const resultCount = document.querySelector("#result-count");
const suffixSearch = document.querySelector("#suffix-search");
const makerFilter = document.querySelector("#maker-filter");
const suffixList = document.querySelector("#suffix-list");
const suffixCount = document.querySelector("#suffix-count");

function renderChips() {
  const query = search.value.trim().toLowerCase();
  const type = typeFilter.value; // now a dictionary key, or "all"
  const results = Object.entries(linhKien).filter(([key, item]) => {
    if (type !== "all" && key !== type) return false;
    const searchable = `${item.ten} ${key} ${item.moTa} ${item.thuongSo.join(" ")} ${item.viDu.join(" ")}`.toLowerCase();
    return searchable.includes(query);
  });

  resultCount.textContent = `${results.length} linh kiện tìm thấy`;
  chipList.innerHTML = results.length ? results.map(([key, item]) => `
    <article class="chip-card">
      <span class="badge">${item.ten}</span>
      <p>${item.moTa}</p>
      <div class="chip-meta">
        <div class="stat"><span>Thương hiệu phổ biến</span><strong>${item.thuongSo.join(", ")}</strong></div>
        <div class="stat"><span>Ví dụ</span><strong>${item.viDu.slice(0, 2).join(" · ")}</strong></div>
      </div>
      <p class="note">${item.luY}</p>
    </article>
  `).join("") : '<p class="empty-state">Không tìm thấy linh kiện phù hợp.</p>';
}

function renderTypeOptions() {
  typeFilter.innerHTML = '<option value="all">Tất cả linh kiện</option>' +
    Object.entries(linhKien).map(([key, item]) => `<option value="${key}">${item.ten}</option>`).join("");
}

function renderSuffixes() {
  const query = suffixSearch.value.trim().toLowerCase();
  const maker = makerFilter.value;
  const results = suffixes.filter((entry) => {
    const searchable = `${entry.maker} ${entry.family} ${entry.label} ${entry.kind} ${entry.meaning}`.toLowerCase();
    return (maker === "all" || entry.maker === maker) && searchable.includes(query);
  });

  suffixCount.textContent = `${results.length} glossary entr${results.length === 1 ? "y" : "ies"}`;
  suffixList.innerHTML = results.length ? results.map((entry) => `
    <article class="suffix-card">
      <div class="suffix-card-top">
        <span class="badge">${entry.maker}</span>
        <span class="suffix-kind">${entry.kind}</span>
      </div>
      <h3><span class="suffix-label">${entry.label}</span><span class="suffix-family">${entry.family}</span></h3>
      <p>${entry.meaning}</p>
    </article>
  `).join("") : '<p class="empty-state">No glossary entries match that search.</p>';
}

search.addEventListener("input", renderChips);
typeFilter.addEventListener("change", renderChips);
suffixSearch.addEventListener("input", renderSuffixes);
makerFilter.addEventListener("change", renderSuffixes);
renderTypeOptions();
renderChips();
renderSuffixes();
