// Edit all portfolio content here.
export const contact = {
  email: "mailto:harishshanmugam2007@gmail.com",
  linkedin: "https://www.linkedin.com/in/harish-shanmugam-447a8a385/",
  github: "https://github.com/harish22-77",
};

export type Project = {
  name: string; tagline: string; role: string; summary: string;
  status?: string; tags: string[]; visual: "hud" | "rover" | "map" | "vision" | "greenhouse" | "solar";
};

export const projects: Project[] = [
  {
    name: "Bike Navigation HUD", visual: "hud",
    tagline: "Rider-focused compact navigation display",
    role: "Prototype hardware, firmware & Bluetooth integration",
    summary: "A compact handlebar display that shows turn and navigation information sent from a smartphone over Bluetooth, using the ChronosESP32 project as the phone-side link. Built around an ESP32-C3 Super Mini and a 0.96-inch OLED, with four physical buttons for rider control, hand-soldered prototype hardware and firmware written in Arduino C++.",
    status: "Prototype / Work in progress",
    tags: ["ESP32-C3 Super Mini", "0.96\" OLED", "Bluetooth", "ChronosESP32", "Four physical buttons", "Hand-soldered hardware", "Arduino C++"],
  },
  {
    name: "AgroRover", visual: "rover",
    tagline: "Weather-aware robotic soil-health monitoring",
    role: "Hardware, firmware & control interface",
    summary: "A four-wheel-drive ESP32 rover for precision agriculture. Farmers define field boundaries and sampling zones; the rover is driven over web or Bluetooth control and feeds readings into a dashboard.",
    status: "In progress — autonomous navigation and accurate NPK sensor calibration are still being developed.",
    tags: ["ESP32", "4WD", "Motor drivers", "Bluetooth", "Web control", "Dashboard"],
  },
  {
    name: "SoilHealth", visual: "map",
    tagline: "Field mapping & soil data dashboard",
    role: "Web dashboard development",
    summary: "A web dashboard concept for mapping fields, visualising soil data and surfacing simple agricultural guidance — designed to pair with AgroRover readings.",
    tags: ["Firebase", "JavaScript", "Data visualisation", "Mapping"],
  },
  {
    name: "SIH Retail AI", visual: "vision",
    tagline: "Intelligent retail analytics prototype",
    role: "Dataset preparation & model training",
    summary: "A prototype using YOLO object detection to recognise products on shelves and improve inventory visibility, trained on a custom dataset with Ultralytics YOLO.",
    tags: ["Python", "Ultralytics YOLO", "Computer vision", "Dataset training"],
  },
  {
    name: "Smart Polyhouse", visual: "greenhouse",
    tagline: "Greenhouse monitoring & automation",
    role: "Sensors, firmware & actuation",
    summary: "An ESP32 system that reads temperature, humidity, soil moisture and light levels, then drives fans, misters and grow lights to keep conditions in range.",
    tags: ["ESP32", "DHT sensing", "Soil moisture", "LDR", "Relays"],
  },
  {
    name: "Dual-Axis Solar Tracker", visual: "solar",
    tagline: "Light-following solar prototype",
    role: "Circuit design & control logic",
    summary: "An LDR-based tracker that steers a panel on two axes with servos, while monitoring voltage and current output.",
    tags: ["Arduino UNO", "LDR array", "Servo control", "V/I monitoring"],
  },
];

export const skills = [
  { group: "Embedded & Electronics", items: ["ESP32", "Arduino UNO", "Sensors", "Actuators", "UART / SPI / I2C", "Motor drivers"] },
  { group: "Programming & AI", items: ["Python", "C / C++ for embedded", "YOLO / Ultralytics", "Computer vision"] },
  { group: "Web & Cloud", items: ["HTML / CSS / JavaScript", "Firebase", "Dashboard development", "GitHub"] },
];
