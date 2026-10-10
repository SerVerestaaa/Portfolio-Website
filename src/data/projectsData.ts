import { CaseStudy } from '@/types/portfolio';

const preferredProjectOrder = [
  "anailytics",
  "lts-systems",
  "hydro-flask-social-content",
  "ember-property-management",
  "ember-email-customer-support",
  "cm-rest-house",
  "autosonic-car-accessories",
  "editorial-layout-portfolio"
];

export const projectsData: CaseStudy[] = ([
  {
    id: "anailytics",
    slug: "anailytics",
    title: "aNAILytics",
    subtitle: "Non-Invasive Pre-Diagnosis System for Iron Deficiency Anemia, CKD, and B12 Deficiency via Fingernail Analysis",
    summary: "A standalone medical pre-diagnostic desktop kiosk combining a Raspberry Pi 5, Sony IMX708 autofocus camera, dual ATmega328P-controlled 32kHz PWM LED lighting arrays, and an EfficientNetB0 neural network (trained on 10,665 clinical fingernail images) to classify Iron Deficiency Anemia, Chronic Kidney Disease (CKD), and Vitamin B12 Deficiency with 98% accuracy and automated printed medical reports.",
    fullDescription: "aNAILytics is a non-invasive biomedical engineering kiosk engineered to facilitate accessible, low-cost pre-diagnostic screening in rural health units and underserved community clinics. In the Philippines, conditions such as iron deficiency anemia (affecting 12.1% of children and 26.4% of pregnant women), chronic kidney disease (CKD), and vitamin B12 deficiency frequently go undetected until reaching advanced stages due to the invasive, costly, and time-consuming nature of conventional venipuncture blood draws and laboratory tests. Systemic deficiencies manifest as discernible physiological indicators in human fingernails—including pallor, Lindsay's half-and-half nails, longitudinal ridging, and hyperpigmentation.\n\nTo bridge this diagnostic gap, our DHVSU computer engineering research team designed and fabricated a dedicated tabletop diagnostic kiosk (measuring 16.5 cm × 25.4 cm × 20.2 cm) featuring a controlled fingernail inspection chamber and a 7-inch capacitive touchscreen. The optical subsystem integrates a 12MP Raspberry Pi Camera Module v3 (Sony IMX708 with phase detection autofocus and HDR) paired with upper (28-LED) and lower (105-LED) SMD 5730 6000K daylight LED arrays driven at 32kHz PWM by an ATmega328P microcontroller to ensure flicker-free, glare-free, and uniform macro illumination. The computational core, powered by an 8GB Raspberry Pi 5 running a custom Kivy touchscreen interface, processes captured nail beds through an EfficientNetB0 convolutional neural network. Evaluated across 41 iterative revisions on a dataset of 10,665 certified clinical images, the final model achieved 98% overall accuracy (100% precision and recall for both CKD and Vitamin B12 deficiency, and 99% recall for anemia). The platform automatically outputs a visual condition probability graph and prints hard-copy diagnostic summaries via an integrated Brother DCP-T720DW printer. The system was validated by Dr. Vince Bryan Viscayno (registered Internal Medicine Nephrologist) and evaluated under ISO 13485:2016 medical device standards, receiving an 'Excellent' 5.00/5.00 rating for Design and Quality.",
    category: "AI & Computer Vision",
    tags: ["Raspberry Pi 5", "EfficientNetB0", "TensorFlow", "OpenCV", "Python", "Kivy GUI", "ATmega328P", "Custom PCB", "Medical AI", "Edge Computing", "DHVSU"],
    status: "Implemented",
    timeframe: "May 2025",
    role: "Hardware, PCB Designer & Embedded / GUI Integrator",
    teamDetails: "DHVSU BSCpE Thesis Team (Shawn Ashley S. De Guzman, John Paul E. Alfaro, Remiel R. Baking, Jhosua Carl N. Camacho, Chris Angelo N. Crud) | Adviser: Engr. Kaniel Ezekiel Ang Faina, CpE | Panelists: Engr. Ranie B. Canlas, Engr. Asil Kastle S. Dela Cruz, Engr. Juvy C. Grume, Engr. Kristine E. Pineda",
    featured: true,
    visibility: "published",
    
    problemStatement: "Traditional diagnosis of iron deficiency anemia, chronic kidney disease (CKD), and vitamin B12 deficiency relies on invasive venipuncture blood tests (Complete Blood Counts, serum ferritin, and creatinine assays) that are expensive, time-consuming, and traumatizing for pediatric and elderly patients. In rural health units with limited clinical laboratories and phlebotomists, early symptoms often go unnoticed until illnesses reach advanced, life-threatening stages. A non-invasive, hygienic, and rapid pre-diagnostic triage tool was required to alert healthcare workers and prompt early medical intervention.",
    
    objectives: [
      "Design and fabricate a compact, ergonomic tabletop enclosure (16.5cm H × 25.4cm L × 20.2cm W) featuring a recessed fingernail inspection chamber and a 7-inch capacitive touchscreen interface.",
      "Implement a closed-loop 32kHz PWM lighting control system utilizing an ATmega328P microcontroller, dual potentiometers, and optocoupled MOSFETs to drive 133 SMD 5730 LEDs with acrylic diffusion for standardized macro illumination.",
      "Curate a certified medical dataset of 10,665 fingernail images categorized into four classes: Healthy (5,413), Iron Deficiency Anemia (2,944), Chronic Kidney Disease (380), and Vitamin B12 Deficiency (1,928).",
      "Develop and train a deep convolutional neural network upgrading from baseline AlexNet to EfficientNetB0 with Swish activation and compound scaling on an NVIDIA GTX 1650 Super (CUDA) to achieve >=95% multi-class accuracy.",
      "Build a multilingual (English and Tagalog) touchscreen interface in Python using Kivy, complete with guided 5-finger capture boxes, condition probability charts, and automated USB report spooling to a Brother DCP-T720DW printer.",
      "Conduct empirical clinical validation with registered medical practitioners (Dr. Vince Bryan Viscayno, IM-Nephrologist) and evaluate the device against ISO 13485:2016 medical device quality standards."
    ],
    
    myContributions: [
      "Engineered the electrical architecture: integrated the 24V 100W switching power supply, XL4015 5A buck converter (24V to 5V), LM7805 regulator, and low-side IRLZ44N MOSFET dimming stages.",
      "Designed and chemically etched the custom double-sided copper clad PCB utilizing ferric chloride, soldering PC817 optocouplers, filtering capacitors, and terminal connectors.",
      "Programmed the ATmega328P microcontroller firmware to read analog potentiometer dividers and generate 32kHz PWM signals for flicker-free camera illumination.",
      "Configured the Raspberry Pi 5 hardware platform, Sony IMX708 12MP Camera Module v3 CSI ribbon cable interface, and the official 7-inch DSI touchscreen.",
      "Co-developed the Python Kivy GUI application (ScreenManager architecture, guided finger bounding box alignment, probability charts, and CUPS USB printer spooling).",
      "Assisted in clinical data gathering, patient testing, and comparative correlation with licensed laboratory CBC/blood chemistry reports."
    ],
    
    systemArchitectureDescription: "The user interacts with a 7-inch touchscreen running a Python Kivy application. Nails are positioned in a recessed chamber illuminated by 133 SMD 5730 LEDs driven at 32kHz PWM by an ATmega328P microcontroller. A 12MP Sony IMX708 camera captures macro images, which are cropped to 224x224 and classified by an EfficientNetB0 neural network on the Raspberry Pi 5. Probability scores are displayed graphically and spooled as a printed medical report to a Brother DCP-T720DW printer.",
    
    architectureDiagram: {
      type: "hardware-software",
      nodes: [
        { id: "cam", label: "Sony IMX708 12MP Camera (CSI)", type: "sensor" },
        { id: "mcu", label: "ATmega328P PWM Controller (32kHz)", type: "mcu" },
        { id: "leds", label: "Dual SMD 5730 6000K LED Arrays (133 LEDs)", type: "actuator" },
        { id: "rpi5", label: "Raspberry Pi 5 (8GB BCM2712 Quad-Core)", type: "mcu" },
        { id: "model", label: "EfficientNetB0 CNN (CUDA / Swish)", type: "model" },
        { id: "ui", label: "7-inch Touchscreen (Kivy GUI)", type: "ui" },
        { id: "printer", label: "Brother DCP-T720DW USB Printer", type: "actuator" }
      ],
      connections: [
        { from: "mcu", to: "leds", label: "32kHz PWM MOSFET Low-Side Drive" },
        { from: "leds", to: "cam", label: "Calibrated Glare-Free Illumination" },
        { from: "cam", to: "rpi5", label: "1080p CSI Macro Video & Stills" },
        { from: "rpi5", to: "model", label: "Normalized 224x224 ROI Tensors" },
        { from: "model", to: "ui", label: "Probability Distribution (IDA/CKD/B12/Healthy)" },
        { from: "ui", to: "printer", label: "USB Print Job (Hard-Copy Medical Report)" }
      ]
    },
    
    components: [
      { name: "Raspberry Pi 5 Model B (8GB)", category: "Hardware", purpose: "Broadcom BCM2712 quad-core Cortex-A76 processor @ 2.4GHz hosting the OS, Kivy interface, and on-device neural network inference." },
      { name: "Raspberry Pi Camera Module v3", category: "Sensor", purpose: "Sony IMX708 12MP sensor with phase-detection autofocus (PDAF), HDR, and 1080p60 capture for ultra-sharp fingernail macro photography." },
      { name: "Raspberry Pi 7\" Capacitive Touchscreen", category: "Interface", purpose: "800×480 resolution, 10-point multi-touch display connected via DSI interface providing patient self-service workflow." },
      { name: "ATmega328P Microcontroller (16MHz)", category: "Microcontroller", purpose: "Dedicated AVR controller reading dual 10k potentiometers to drive ultrasonic 32kHz PWM signals for flicker-free LED illumination." },
      { name: "Dual-Zone SMD 5730 LED Arrays", category: "Actuator", purpose: "133 daylight 6000K LEDs (105 bottom, 28 top) behind acrylic diffusers creating shadowless, reproducible nail lighting." },
      { name: "XL4015 Step-Down DC-DC Buck Converter", category: "Hardware", purpose: "Converts 24V DC input down to regulated 5V 5A to deliver robust power to the Raspberry Pi 5 without thermal throttling." },
      { name: "24V 100W Switching Power Supply", category: "Hardware", purpose: "Industrial AC-DC converter delivering up to 4.2A at 24V DC to power high-density LED arrays and internal power rails." },
      { name: "Custom Etched Double-Sided PCB", category: "Hardware", purpose: "Hand-etched copper clad board with ferric chloride housing IRLZ44N MOSFETs, PC817 optocouplers, and LM7805 regulator." },
      { name: "3D-Printed Desktop Kiosk Enclosure", category: "Hardware", purpose: "Custom PLA enclosure (16.5cm H × 25.4cm L × 20.2cm W) with recessed finger inspection aperture and slanted touchscreen face." },
      { name: "Brother DCP-T720DW Printer", category: "Actuator", purpose: "Color ink-tank printer connected via USB, generating hard-copy patient diagnostic reports and referral documentation." }
    ],
    
    technicalImplementation: "The software stack runs on Raspberry Pi OS. The graphical user interface is built in Python using Kivy, configured for the native 800×480 touchscreen with the Michroma typography design. A multi-stage ScreenManager guides users through demographic data entry, camera positioning within a live red-bordered nail targeting reticle, and model evaluation. The computer vision pipeline crops the fingernail region and rescales it to 224×224 pixels. Inference is performed by EfficientNetB0 with Swish activations, producing softmax probabilities across four classes. The resulting condition probability graph is rendered on-screen and formatted into an official medical report that spools directly to the Brother printer via CUPS.",
    
    codeSnippets: [
      {
        title: "Kivy Touchscreen Architecture & ScreenManager Navigation",
        language: "python",
        code: `from kivy.app import App
from kivy.uix.screenmanager import ScreenManager, Screen, FadeTransition
from kivy.core.window import Window
from kivy.core.text import LabelBase

# Configure official 7-inch display resolution & touch parameters
Window.size = (800, 480)
Window.maximize()
Window.title = "aNAILytics"

LabelBase.register(name="Michroma", fn_regular="fonts/Michroma-Regular.ttf")

class aNAILyticsApp(App):
    def build(self):
        sm = ScreenManager(transition=FadeTransition(duration=0.2))
        sm.add_widget(BootScreen(name='boot'))
        sm.add_widget(NewUserScreen(name='new_user'))        # English / Tagalog registration
        sm.add_widget(NailScanScreen(name='nail_scan'))      # 5-finger guided camera reticle
        sm.add_widget(ResultScreen(name='results'))          # Probability distribution chart
        sm.add_widget(ProfileScreen(name='profile'))
        sm.add_widget(SettingsScreen(name='settings'))
        return sm`,
        explanation: "Authentic Kivy ScreenManager initialization from Appendix F of the DHVSU thesis, configuring the 800x480 touchscreen interface and screen routing."
      },
      {
        title: "EfficientNetB0 Training Pipeline & Real-Time Data Augmentation",
        language: "python",
        code: `from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications import EfficientNetB0
from tensorflow.keras import layers, models

# Augmentation pipeline to simulate clinic lighting variations and nail alignments
train_datagen = ImageDataGenerator(
    rescale=1.0 / 255.0,
    rotation_range=30,
    zoom_range=0.2,
    horizontal_flip=True,
    width_shift_range=0.2,
    height_shift_range=0.2,
    shear_range=0.2,
    brightness_range=[0.8, 1.2],
    fill_mode='reflect'
)

train_data = train_datagen.flow_from_directory(
    'dataset/train',
    target_size=(224, 224),
    batch_size=32,
    class_mode='categorical',
    shuffle=True,
    seed=42
)

# EfficientNetB0 with Swish Activation & Compound Scaling (CUDA GPU)
base_model = EfficientNetB0(weights='imagenet', include_top=False, input_shape=(224, 224, 3))
base_model.trainable = True

model = models.Sequential([
    base_model,
    layers.GlobalAveragePooling2D(),
    layers.BatchNormalization(),
    layers.Dropout(0.3),
    layers.Dense(256, activation='swish'),
    layers.Dense(4, activation='softmax') # Healthy, Anemic, CKD, B12 Deficiency
])`,
        explanation: "TensorFlow training pipeline from Chapter 3 of the thesis, showing real-time medical image augmentation and EfficientNetB0 architecture."
      },
      {
        title: "ATmega328P 32kHz High-Frequency PWM LED Dimmer Routine",
        language: "cpp",
        code: `// ATmega328P 32kHz High-Frequency PWM LED Dimmer
// Generates ultrasonic PWM on Pins 9 & 10 to eliminate camera sensor rolling-shutter flicker

const int POT_TOP_PIN = A1;    // Potentiometer for Upper LED Array (28 LEDs)
const int POT_BOT_PIN = A2;    // Potentiometer for Lower LED Array (105 LEDs)
const int PWM_TOP_PIN = 9;     // Timer1 OC1A
const int PWM_BOT_PIN = 10;    // Timer1 OC1B

void setup() {
  pinMode(PWM_TOP_PIN, OUTPUT);
  pinMode(PWM_BOT_PIN, OUTPUT);
  
  // Configure Timer 1 for Fast PWM, 8-bit, No Prescaling -> 16MHz / (1 * 510) ≈ 31.4 kHz
  TCCR1A = _BV(COM1A1) | _BV(COM1B1) | _BV(WGM10);
  TCCR1B = _BV(WGM12) | _BV(CS10);
}

void loop() {
  int valTop = analogRead(POT_TOP_PIN);
  int valBot = analogRead(POT_BOT_PIN);
  
  // Map 10-bit ADC to 8-bit PWM duty cycle
  OCR1A = map(valTop, 0, 1023, 0, 255);
  OCR1B = map(valBot, 0, 1023, 0, 255);
  
  delay(20);
}`,
        explanation: "Hardware firmware running on the onboard ATmega328P microcontroller, driving Timer1 fast PWM to eliminate LED camera banding."
      }
    ],
    
    challengesAndDecisions: [
      {
        challenge: "Ambient room lighting variations and specular glare on curved fingernail plates caused severe chromaticity skew in image capture.",
        decision: "Engineered a closed fingernail inspection chamber with upper (28-LED) and lower (105-LED) SMD 5730 arrays diffused through white acrylic and dimmed via 32kHz PWM.",
        outcome: "Created a completely uniform, shadowless lighting environment with zero camera sensor rolling-shutter banding."
      },
      {
        challenge: "Initial AlexNet baseline model suffered from severe multi-class confusion, frequently misidentifying subtle Chronic Kidney Disease nail signs as Healthy.",
        decision: "Migrated to EfficientNetB0 with Swish activation and compound scaling, iterating through 41 model versions and applying tiered fine-tuning over 72 epochs.",
        outcome: "Model v41 achieved 98% overall accuracy, with 100% precision and recall on both CKD and Vitamin B12 deficiency classes."
      },
      {
        challenge: "High current demands of the 24V LED array and Raspberry Pi 5 caused electrical switching noise on the logic rails.",
        decision: "Isolated logic and power stages using PC817 optocouplers, an XL4015 5A buck converter, an LM7805 regulator, and dedicated ground planes on the custom etched PCB.",
        outcome: "Ensured clean, noise-free 5V power delivery with zero controller crashes during continuous operation."
      }
    ],
    
    testingAndValidation: "The deep learning model was evaluated across 41 iterations over 72 epochs, achieving an AUC of 0.99, a macro F1-score of 0.99, and 98% overall accuracy. Real-world validation was conducted on clinical patients whose conditions were independently confirmed via licensed diagnostic laboratories (Capati Diagnostic Laboratory and Accu-Chek Clinical Laboratory). In blind trials, aNAILytics correctly matched clinical diagnoses for healthy controls, CKD Stage 5 patients, and severe iron deficiency anemia patients. The complete system was evaluated under ISO 13485:2016 medical device standards, earning a perfect 5.00/5.00 for Design and Quality and an overall acceptability rating of 4.41/5.00 ('Good'). The research was successfully defended and awarded 2nd Place at the Central Luzon Health Research Forum.",
    
    resultsAndLimitations: {
      implemented: [
        "Fully functional desktop medical diagnostic kiosk with 3D-printed enclosure (16.5 × 25.4 × 20.2 cm).",
        "Raspberry Pi 5 computational core running custom Kivy touchscreen UI and Sony IMX708 autofocus camera.",
        "Custom etched double-sided PCB with ATmega328P-driven 32kHz PWM LED dimming across 133 SMD 5730 LEDs.",
        "Final EfficientNetB0 model (v41) trained on 10,665 clinical fingernail images with 98% overall accuracy.",
        "Brother DCP-T720DW printer integration generating immediate physical medical pre-diagnosis reports.",
        "Formally passed thesis oral defense at DHVSU College of Engineering and Architecture (May 16, 2025)."
      ],
      tested: [
        "Clinical cross-validation against laboratory-confirmed hemoglobin (g/L) and creatinine (mg/dL) blood test panels.",
        "Multi-class confusion matrix testing across Healthy, Anemic, CKD, and B12 Deficiency cohorts.",
        "ISO 13485:2016 medical device quality, usability, and safety surveys with healthcare professionals."
      ],
      limitations: [
        "Designed strictly as a non-invasive pre-diagnostic and screening triage aid; cannot replace formal venipuncture laboratory CBC or renal function tests.",
        "Severe physical nail trauma, fungal onychomycosis, or opaque cosmetic nail polish obstruct optical feature extraction.",
        "Sequential single-patient scanning requires approximately 60–90 seconds per complete 5-finger analysis."
      ],
      futureWork: [
        "Incorporate a dedicated Raspberry Pi NVMe SSD HAT for high-speed local data persistence and instant cold-boot times.",
        "Deploy multispectral optical sensors to perform direct non-invasive photometric hemoglobin absorption measurements."
      ]
    },
    
    lessonsLearned: [
      "In biomedical computer vision, hardware-controlled optical environments (calibrated lighting, diffusers, autofocus) matter just as much as deep learning architectures.",
      "Developing a medical screening device requires adhering to rigorous regulatory guidelines (such as ISO 13485:2016) and maintaining humility about the boundaries of pre-diagnostic tools."
    ],
    
    demoUrl: "",
    sourceUrl: "https://github.com/SerVerestaaa/anailytics-research",
    docUrl: "/documents/aNAILytics_Thesis_Paper_DHVSU.pdf",
    images: [
      { url: "/projects/anailytics/anailytics-thumb.jpg", caption: "aNAILytics Assembled 3D-Printed Desktop Diagnostic Kiosk Enclosure (Top/Isometric View)", alt: "aNAILytics Assembled 3D-Printed Desktop Kiosk Enclosure" },
      { url: "/projects/anailytics/anailytics-device-front.jpg", caption: "Physical Inspection Chamber with Finger Scanning Aperture and Recessed Camera Mount", alt: "aNAILytics Front Inspection Chamber and Camera Aperture" },
      { url: "/projects/anailytics/anailytics-touchscreen-live.jpg", caption: "7-inch Capacitive Touchscreen Running Kivy User Interface and Live Condition Probability Graph", alt: "Live Kivy Touchscreen Diagnostic Interface" },
      { url: "/projects/anailytics/anailytics-kivy-scan.jpg", caption: "Kivy Guided 5-Finger Capture Interface with Alignment Target Box and Bilingual Labels", alt: "Kivy Guided Fingernail Scanning Interface" },
      { url: "/projects/anailytics/anailytics-printed-report.jpg", caption: "Physical Diagnostic Summary Report Printed via Brother DCP-T720DW Printer", alt: "Printed Medical Pre-Diagnosis Report" },
      { url: "/projects/anailytics/anailytics-model-heatmap.png", caption: "EfficientNetB0 Model v41 Classification Report Heatmap (98% Accuracy, 100% B12 & CKD Precision)", alt: "Model v41 Classification Report Heatmap" },
      { url: "/projects/anailytics/anailytics-3d-cad.png", caption: "3D CAD Model Blueprint with Exact Dimensions (16.5cm H × 25.4cm L × 20.2cm W)", alt: "3D CAD Kiosk Blueprints with Dimensions" },
      { url: "/projects/anailytics/anailytics-pcb-etched.jpg", caption: "Custom Chemical-Etched Double-Sided Copper Clad PCB for Power and Lighting Regulation", alt: "Custom Etched Copper Clad PCB" },
      { url: "/projects/anailytics/anailytics-led-matrix.jpg", caption: "Dual-Zone SMD 5730 6000K LED Array for Calibrated Macro Illumination", alt: "SMD 5730 LED Matrix Illumination Board" },
      { url: "/projects/anailytics/anailytics-chassis-assembly.jpg", caption: "Physical Chassis Mounting and Internal Electronics Integration in DHVSU Laboratory", alt: "Chassis Assembly and Internal Electronics Mounting" }
    ]
  },

  {
    id: "arduino-gas-leak",
    slug: "arduino-gas-leak",
    title: "Automated Gas Leakage Detection and Valve Control",
    subtitle: "DHVSU Closed-Loop Feedback Control System with 12V Solenoid Emergency Valve & LCD Telemetry",
    summary: "An automated safety and feedback control system developed at DHVSU integrating an Arduino UNO, MQ-2 gas sensor, 12V DC inline solenoid valve, optical relay isolation, buck converter, LCD telemetry, and active buzzer with physical reset latching.",
    fullDescription: "Developed for the Feedback and Control System curriculum at Don Honorio Ventura State University (DHVSU), this automated safety system is engineered to mitigate explosion and inhalation hazards from unintended LPG and combustible gas leaks in domestic and industrial environments. Operating as a closed-loop sensory-actuation infrastructure, the system continuously monitors ambient air via an MQ-2 semiconductor sensor. When gas concentration crosses the critical threshold, the Arduino UNO initiates an emergency sequence: updating the 16x2 I2C LCD to 'Gas Detected! Level: Dangerous', illuminating a red indicator LED, sounding an active buzzer alarm, and energizing an optocoupled relay to cut power to an inline 12V solenoid valve mounted directly on the LPG supply line. To ensure verified human inspection before gas restoration, the system automatically latches into a safe lockout state ('done. PRESS RESET BTN'), requiring manual actuation of a physical red reset pushbutton before reopening the solenoid valve and restoring gas flow.",
    category: "Robotics & Automation",
    tags: ["Arduino UNO", "Feedback & Control", "C++", "MQ-2 Sensor", "12V Solenoid Valve", "Relay Control", "Buck Converter", "I2C LCD", "Embedded Systems", "DHVSU"],
    status: "Implemented",
    timeframe: "December 2023",
    role: "Lead Hardware Assembler & Firmware Integrator",
    teamDetails: "DHVSU Computer Engineering Project Team (Jhosua Carl N. Camacho, Rommel B. Avelino, Remiel R. Baking, Jhunnel T. Bitangcol, Paolo Gabriel F. Cardeño, Clarissa M. Cuyugan, Trisha Veronica J. De Juan; Adviser: Engr. Kristopher Rose Holgado)",
    featured: true,
    visibility: "published",
    
    problemStatement: "Unintended gas leaks in residential and industrial environments represent acute combustion, explosion, and suffocation hazards. Standard passive gas detectors only emit audible sound but do not physically isolate escaping gas lines, leaving unattended facilities vulnerable to catastrophic ignition. A reliable, responsive feedback control system was required to sense leaks, provide immediate multi-modal telemetry, and physically shut off the gas supply at the cylinder source.",
    
    objectives: [
      "Construct an automated gas detection and valve control circuit using an Arduino UNO, MQ-2 sensor, 12V DC power supply, and step-down buck converter.",
      "Integrate an inline 12V solenoid valve operated via an isolated 5V relay module to reliably cut off LPG flow upon gas detection.",
      "Provide real-time visual and audible feedback using a 16x2 I2C LCD, active buzzer, and red indicator LED to communicate system state and danger levels.",
      "Implement a secure manual safety reset protocol via a dedicated red pushbutton to ensure the environment is certified safe before reopening the gas valve.",
      "Conduct real-world breadboard testing and prototype casing fabrication to validate sensor calibration and response times under butane gas exposure."
    ],
    
    myContributions: [
      "Constructed the physical system wiring, power distribution architecture, and AC-to-12V DC converter with buck step-down regulation to 5V DC.",
      "Integrated the 16x2 LCD, buzzer, status LED, and red momentary reset pushbutton onto the custom prototype casing.",
      "Developed the embedded C/C++ control logic on Arduino IDE, implementing the threshold comparison, valve cut-off triggering, and state transitions.",
      "Conducted physical component and lighter gas exposure testing to calibrate sensor responsiveness and verify solenoid deactivation."
    ],
    
    systemArchitectureDescription: "AC mains voltage is rectified into 12V DC to energize the solenoid valve, while a buck converter steps down 12V to 5V DC to power the Arduino UNO, MQ-2 sensor, LCD, and logic circuitry. When the MQ-2 sensor reports dangerous gas concentration, the Arduino signals the relay to actuate the solenoid valve, triggers the buzzer and red LED, and updates the LCD display.",
    
    architectureDiagram: {
      type: "sensor-actuator",
      nodes: [
        { id: "pwr", label: "AC 220V -> 12V DC Power Supply", type: "logic" },
        { id: "buck", label: "DC-DC Buck Converter (12V -> 5V)", type: "logic" },
        { id: "mq2", label: "MQ-2 Gas Sensor Module (Analog A0)", type: "sensor" },
        { id: "uno", label: "Arduino UNO R3 (ATmega328P)", type: "mcu" },
        { id: "btn", label: "Red Reset Pushbutton (Pin D2)", type: "sensor" },
        { id: "lcd", label: "16x2 Character I2C LCD (0x27)", type: "ui" },
        { id: "buzzer", label: "Active Buzzer + Red Alarm LED", type: "actuator" },
        { id: "relay", label: "5V Optocoupled Relay Module", type: "actuator" },
        { id: "valve", label: "12V DC Solenoid Valve (LPG Line)", type: "actuator" }
      ],
      connections: [
        { from: "pwr", to: "buck", label: "12V DC Main Rail" },
        { from: "pwr", to: "valve", label: "12V Solenoid Rail" },
        { from: "buck", to: "uno", label: "5V DC Logic Power" },
        { from: "mq2", to: "uno", label: "Analog PPM Signal" },
        { from: "btn", to: "uno", label: "Manual Reset High" },
        { from: "uno", to: "lcd", label: "I2C SDA / SCL" },
        { from: "uno", to: "buzzer", label: "Warning Signal High" },
        { from: "uno", to: "relay", label: "Actuate Signal D8" },
        { from: "relay", to: "valve", label: "Cutoff / Close Valve" }
      ]
    },
    
    components: [
      { name: "Arduino UNO R3", category: "Microcontroller", purpose: "The core computational brain receiving MQ-2 analog signals and coordinating alarms, LCD telemetry, and valve actuation." },
      { name: "MQ-2 Gas Sensor Module", category: "Sensor", purpose: "Detects combustible gases including LPG, butane, propane, ethanol, and smoke via heated SnO2 semiconductor element." },
      { name: "12V DC Solenoid Valve", category: "Actuator", purpose: "Plumbed directly inline with the LPG supply line to mechanically isolate gas output upon emergency signal." },
      { name: "5V Optocoupled Relay Module", category: "Actuator", purpose: "Interfaces the 5V Arduino microcontroller output to switch the high-current 12V solenoid valve circuit safely." },
      { name: "12V DC Switching Power Supply", category: "Hardware", purpose: "Primary AC-to-DC regulated power supply converting AC wall outlet input into steady 12V DC." },
      { name: "DC-DC Buck Converter Module", category: "Hardware", purpose: "Steps down 12V DC to a stable 5V DC rail to power the Arduino UNO, sensors, and LCD display." },
      { name: "16x2 Character I2C LCD Display", category: "Interface", purpose: "Provides real-time visual telemetry indicating safe levels, danger states, deactivation progress, and reset prompts." },
      { name: "Active Warning Buzzer", category: "Actuator", purpose: "Produces loud acoustic frequency alerts upon detecting gas leakage before automated deactivation." },
      { name: "Red Momentary Reset Pushbutton", category: "Interface", purpose: "Manual operator safety reset button required to clear latched emergency states and reopen the gas valve." },
      { name: "Custom Fabricated Enclosure", category: "Hardware", purpose: "Durable prototype casing with dedicated cutouts for the LCD, MQ-2 intake, reset button, and wiring terminal harness." }
    ],
    
    technicalImplementation: "Firmware operates as a closed-loop multi-stage safety controller. Under nominal conditions, the LCD reads 'GasLeak Detector / Status: Safe' and the valve remains energized open. When the MQ-2 analog signal crosses the dangerous threshold (calibrated via lighter gas trials), the Arduino immediately updates the LCD to 'Gas Detected! / Level: Dangerous', illuminates the warning LED, and sounds the buzzer. The system then enters automated deactivation ('Deactivating...'): tripping the relay to snap the 12V solenoid closed. Once isolated, the buzzer auto-quiets ('System Refresh') and transitions to a latched safety lockout ('done. / PRESS RESET BTN'). The solenoid cannot reopen until an operator physically presses the red reset button, certifying the premises are inspected and safe.",
    
    codeSnippets: [
      {
        title: "Arduino C++ Closed-Loop Gas Detection, Solenoid Actuation & Reset Loop",
        language: "cpp",
        code: `#include <Wire.h>
#include <LiquidCrystal_I2C.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);

const int MQ2_PIN = A0;
const int RELAY_PIN = 8;     // Drives 12V Solenoid Valve
const int BUZZER_PIN = 9;    // Warning Buzzer
const int LED_PIN = 10;      // Red Warning LED
const int RESET_BTN_PIN = 2; // Red Momentary Reset Pushbutton

const int THRESHOLD_DANGER = 450;
bool isEmergencyLatched = false;

void displaySafe() {
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("GasLeak Detector");
  lcd.setCursor(0, 1);
  lcd.print("Status: Safe    ");
}

void setup() {
  pinMode(RELAY_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(LED_PIN, OUTPUT);
  pinMode(RESET_BTN_PIN, INPUT_PULLUP);

  // Normal initial state: Valve open (Relay LOW/Normally-Closed rail)
  digitalWrite(RELAY_PIN, LOW);
  digitalWrite(BUZZER_PIN, LOW);
  digitalWrite(LED_PIN, LOW);

  lcd.init();
  lcd.backlight();
  displaySafe();
}

void loop() {
  if (!isEmergencyLatched) {
    int gasVal = analogRead(MQ2_PIN);

    if (gasVal >= THRESHOLD_DANGER) {
      // 1. Alert State
      digitalWrite(LED_PIN, HIGH);
      digitalWrite(BUZZER_PIN, HIGH);
      lcd.clear();
      lcd.setCursor(0, 0);
      lcd.print("Gas Detected!!!!");
      lcd.setCursor(0, 1);
      lcd.print("Level: Dangerous");
      delay(2000);

      // 2. Automated Deactivation (Cutoff Valve)
      lcd.setCursor(0, 1);
      lcd.print("Deactivating....");
      digitalWrite(RELAY_PIN, HIGH); // Trip Relay -> Close 12V Solenoid Valve
      delay(3000);

      // 3. System Refresh (Quiet buzzer, keep valve closed)
      digitalWrite(BUZZER_PIN, LOW);
      lcd.clear();
      lcd.setCursor(0, 0);
      lcd.print("System Refresh  ");
      delay(2000);

      // 4. Latch to Reset Prompt
      lcd.clear();
      lcd.setCursor(0, 0);
      lcd.print("done.           ");
      lcd.setCursor(0, 1);
      lcd.print("PRESS RESET BTN ");
      isEmergencyLatched = true;
    }
  } else {
    // Wait for physical red button press to reset
    if (digitalRead(RESET_BTN_PIN) == LOW) {
      delay(50); // Debounce
      if (digitalRead(RESET_BTN_PIN) == LOW) {
        // Reset system to safe nominal operation
        digitalWrite(RELAY_PIN, LOW); // Reopen solenoid valve
        digitalWrite(LED_PIN, LOW);
        digitalWrite(BUZZER_PIN, LOW);
        isEmergencyLatched = false;
        displaySafe();
        delay(1000);
      }
    }
  }
}`,
        explanation: "Authentic DHVSU embedded C++ closed-loop control routine implementing dangerous leak detection, automated solenoid valve shutoff, buzzer muting after isolation, and physical pushbutton reset lockout."
      }
    ],
    
    challengesAndDecisions: [
      {
        challenge: "Buzzer stopped sounding during initial hardware casing integration.",
        decision: "Diagnosed physical debris obstructing the buzzer acoustic aperture; cleared and wiped the diaphragm, restoring loud alert tone.",
        outcome: "Verified full acoustic alert volume without needing component replacement."
      },
      {
        challenge: "MQ-2 sensor got wet during testing, causing continuous false-positive alarm triggers.",
        decision: "Allowed the SnO2 semiconductor sensor grid to dry completely before re-calibrating clean air baseline resistance.",
        outcome: "False alarms ceased and normal sensitivity returned once completely dry."
      },
      {
        challenge: "Operating a 12V DC high-current solenoid valve directly from 5V Arduino microcontroller pins.",
        decision: "Implemented an optocoupled relay module and dual-voltage power architecture using a 12V DC power supply stepped down to 5V DC via buck converter.",
        outcome: "Ensured clean electrical isolation between the inductive solenoid coil and the microcontroller logic rail."
      }
    ],
    
    testingAndValidation: "Initial circuit verification was executed on breadboards using controlled lighter gas discharges to record analog ADC thresholds. After validating timing and relay logic, components were assembled into the custom casing and coupled to a mini demonstration LPG cylinder. Testing confirmed that gas release immediately prompted LCD danger warnings, energized the relay to shut the solenoid valve within seconds, and held the system locked until the red pushbutton was manually depressed.",
    
    resultsAndLimitations: {
      implemented: [
        "Fully functional automated gas leakage detection and valve shutoff prototype.",
        "Closed-loop feedback control with 12V solenoid valve, 16x2 I2C LCD, and buzzer.",
        "Custom prototype casing with physical red reset button and mini demonstration cylinder.",
        "Academic case study presented to DHVSU College of Engineering and Architecture (Dec 2023)."
      ],
      tested: [
        "Butane gas exposure using lighter test method.",
        "Automated solenoid cutoff speed and manual reset button debounce latching."
      ],
      limitations: [
        "Educational prototype designed for feedback control demonstration rather than certified industrial hazardous environments.",
        "Commercial deployment would require ATEX/IECEx explosion-proof sealed casing and industrial gas valve certification."
      ],
      futureWork: [
        "Incorporate GSM SMS alert module (SIM800L) for remote occupant notifications.",
        "Integrate rechargeable Li-ion UPS backup circuit for continuous operation during power grid outages."
      ]
    },
    
    lessonsLearned: [
      "Physical testing environments expose mechanical issues (debris, moisture) that pure software simulations never reveal.",
      "Safety systems must incorporate positive human verification (manual reset button) before re-energizing hazardous supply lines."
    ],
    
    demoUrl: "",
    sourceUrl: "https://github.com/SerVerestaaa/arduino-gas-leak-shutoff",
    docUrl: "/documents/Automated_Gas_Leakage_Detection_and_Valve_Control_DHVSU.pdf",
    images: [
      { url: "/projects/gas-leak/gas-leak-thumb.jpg", caption: "Completed automated gas leakage detection prototype enclosure with MQ-2 sensor, buzzer, red reset button, and LCD telemetry readout", alt: "Automated Gas Leakage Detection Enclosure Top View" },
      { url: "/projects/gas-leak/gas-leak-solenoid.jpg", caption: "12V Solenoid valve assembly mounted on mini demonstration LPG cylinder with red indicator LED active", alt: "12V Solenoid Valve on Mini LPG Tank" },
      { url: "/projects/gas-leak/gas-leak-wiring.jpg", caption: "Enclosure interior wiring harness: 16x2 I2C LCD backpack, red reset button terminals, buck converter, relay module, and power supply", alt: "Internal Enclosure Wiring and Component Layout" },
      { url: "/projects/gas-leak/gas-leak-assembly.jpg", caption: "Physical prototype casing fabrication, cutting, and component testing in the DHVSU laboratory", alt: "Team Fabrication and Hardware Assembly" }
    ]
  },

  {
    id: "lts-systems",
    slug: "lts-systems",
    title: "Ligaya Technology Solutions Systems Suite",
    subtitle: "Custom Full-Stack Web Portals, Business Applications & Client Solutions",
    summary: "A suite of web application platforms, business management systems, and technical software projects engineered at Ligaya Technology Solutions for local businesses, enterprises, and client initiatives.",
    fullDescription: "During my work with Ligaya Technology Solutions, I contributed to building tailored web software, administrative dashboards, and custom database solutions for diverse clients. Projects ranged from inventory and transaction management systems to client portals and academic tech solutions. These platforms emphasize clean user interface design, secure role-based access control, indexed relational database schemas, and fast page load times.",
    category: "Web & System Development",
    tags: ["JavaScript", "PHP", "Python", "SQL", "HTML/CSS", "Full-Stack", "Web Portals", "Database Architecture"],
    status: "Implemented",
    timeframe: "2023 - Present",
    role: "System & Web Developer",
    teamDetails: "Ligaya Technology Solutions Engineering Team",
    featured: true,
    visibility: "published",
    
    problemStatement: "Small businesses and growing organizations struggle with manual paperwork, disjointed spreadsheet records, and outdated legacy software that lacks modern responsiveness, secure authentication, and real-time reporting.",
    
    objectives: [
      "Engineer responsive web portals with secure authentication and role-based permissions (Admin, Staff, Client).",
      "Design normalized MySQL database schemas for fast search queries and transaction integrity.",
      "Implement data export capabilities (PDF reports, CSV logs) and real-time dashboard analytics."
    ],
    
    myContributions: [
      "Built frontend user interfaces using modern CSS variables, responsive grid layouts, and clean DOM interactions.",
      "Developed backend PHP/Python API endpoints handling authentication sessions, CRUD database operations, and data sanitization.",
      "Designed database tables, foreign key constraints, and SQL indexing strategies.",
      "Performed client walkthroughs, technical troubleshooting, and server deployment setups."
    ],
    
    systemArchitectureDescription: "Standard 3-tier web application architecture featuring a responsive frontend UI, RESTful API backend handling business logic and authentication, and a relational SQL database.",
    
    architectureDiagram: {
      type: "web-stack",
      nodes: [
        { id: "fe", label: "Responsive Frontend UI (HTML5/CSS3/JS)", type: "ui" },
        { id: "be", label: "Backend Web Server (PHP / Python Flask)", type: "mcu" },
        { id: "auth", label: "Session & RBAC Auth Middleware", type: "logic" },
        { id: "db", label: "Relational SQL Database (MySQL/MariaDB)", type: "cloud" }
      ],
      connections: [
        { from: "fe", to: "be", label: "HTTPS / REST API Requests" },
        { from: "be", to: "auth", label: "Validate Token / Session" },
        { from: "auth", to: "db", label: "Indexed SQL Query / Commit" },
        { from: "db", to: "fe", label: "JSON Data Response" }
      ]
    },
    
    components: [
      { name: "Frontend Client Interface", category: "Interface", purpose: "Responsive, dark/light theme web interfaces optimized for desktop and mobile browsers." },
      { name: "PHP / Python Server Endpoints", category: "Software", purpose: "Processes business logic, validates input fields, and handles data transactions." },
      { name: "MySQL Relational Database", category: "Database", purpose: "Stores encrypted user credentials, transaction logs, and management records." }
    ],
    
    technicalImplementation: "Security is prioritized through prepared SQL statements (PDO/MySQLi) to prevent SQL injection, password hashing using `bcrypt`, input sanitization against XSS attacks, and CSRF token verification on state-modifying POST requests.",
    
    codeSnippets: [
      {
        title: "Secure SQL Transaction & Session Authentication Middleware",
        language: "php",
        code: `<?php
session_start();
require_once 'db_config.php';

function verify_admin_session() {
    if (!isset($_SESSION['user_id']) || $_SESSION['user_role'] !== 'ADMIN') {
        http_response_code(403);
        echo json_encode(["status" => "error", "message" => "Unauthorized access."]);
        exit();
    }
}

// Prepared Statement Query Example
function get_system_metrics($pdo) {
    verify_admin_session();
    $stmt = $pdo->prepare("SELECT status, COUNT(*) as total FROM transactions WHERE date >= CURDATE() GROUP BY status");
    $stmt->execute();
    return $stmt->fetchAll(PDO::FETCH_ASSOC);
}`,
        explanation: "Backend PHP authorization check and prepared SQL transaction query."
      }
    ],
    
    challengesAndDecisions: [
      {
        challenge: "Slow query execution times when rendering dashboard analytics over thousands of legacy database records.",
        decision: "Optimized database tables by adding composite indexes on commonly queried date and status columns.",
        outcome: "Reduced page load query response times from 1.8 seconds down to under 120ms."
      }
    ],
    
    testingAndValidation: "Conducted security penetration tests (SQLi, XSS, CSRF injection attempts), responsive layout testing across 8 viewport sizes, and database transaction load testing.",
    
    resultsAndLimitations: {
      implemented: [
        "Deployed functional web portals for client business operations.",
        "Role-based access control dashboards with analytics export."
      ],
      tested: [
        "Input sanitization and query optimization under multi-user concurrency."
      ],
      limitations: [
        "Client non-disclosure agreements (NDAs) restrict publishing proprietary client names and source code repositories for specific enterprise projects."
      ],
      futureWork: [
        "Migrate client applications to modern Next.js microservices architecture for enhanced static generation and server-side rendering."
      ]
    },
    
    lessonsLearned: [
      "Designing clean data models up front saves hundreds of hours of backend refactoring later.",
      "Clear communication with non-technical business stakeholders is just as critical as writing clean code."
    ],
    
    demoUrl: "",
    sourceUrl: "",
    docUrl: "",
    images: [
      { url: "/projects/lts-1.svg", caption: "Ligaya Technology Solutions Full-Stack Web Architecture", alt: "LTS Systems Architecture" }
    ]
  },

  {
    id: "navguino-rover",
    slug: "navguino-rover",
    title: "NavguinoRover",
    subtitle: "Arduino Autonomous Barricade Avoidance 4WD Robotic Platform",
    summary: "A 4-wheel drive autonomous obstacle-avoiding mobile robot engineered using an Arduino Uno, L293D motor driver shield, sweeping SG90 micro-servo, and HC-SR04 ultrasonic distance sensor with dynamic multi-angle path planning.",
    fullDescription: "The Arduino Autonomous Barricade Avoidance System (aptly designated 'NavguinoRover') is a mobile robotics and control theory case study developed for CpE - FCS 313 (Feedback and Control Systems) at Don Honorio Ventura State University (DHVSU). The rover operates autonomously without human operator telemetry: continuously transmitting 40 kHz ultrasonic pulses, reading echo reflections, and computing obstacle clearance distances in real time. Upon detecting an obstruction within its 15 cm safety buffer, the rover executes a multi-stage feedback response: immediately cutting DC motor forward drive, executing a stabilized reverse clearing maneuver, panning the sensor head across left and right angular bearings via a TowerPro SG90 servo, evaluating directional spatial clearances, and executing an autonomous differential turn toward the unobstructed vector before resuming forward mission traversal.",
    category: "Robotics & Automation",
    tags: ["Arduino Uno", "Robotics", "C++", "Obstacle Avoidance", "Feedback & Control", "Ultrasonic Sensor", "Servo Control", "L293D Shield", "Embedded Systems"],
    status: "Implemented",
    timeframe: "December 2023",
    role: "Lead Hardware Assembler & Firmware Integrator",
    teamDetails: "DHVSU Computer Engineering Project Team (Jhosua Carl Camacho, Zedrix Corpuz, Elmer Cortez, Jeric Cortez, Raiza Mae David)",
    featured: true,
    visibility: "published",
    
    problemStatement: "Autonomous navigation in unstructured indoor environments requires responsive real-time distance perception and reliable actuation without computational bloat. Small mobile robotic systems frequently suffer from blind spots, glancing collisions against non-perpendicular barriers, and drive train detachment under rotational torque stresses. An accessible, reproducible feedback control platform was required to demonstrate closed-loop sensory-motor control in physical robotics education.",
    
    objectives: [
      "Construct a durable 4WD chassis utilizing four independent DC TT gear motors powered by a high-discharge 7.4V dual-18650 lithium-ion battery system.",
      "Integrate an Arduino Uno with an L293D/AFMotor driver shield to orchestrate bidirectional motor speed and directional actuation via 1 kHz PWM.",
      "Mount an HC-SR04 ultrasonic sensor on a TowerPro SG90 micro-servo to provide dynamic 180-degree field-of-view spatial scanning.",
      "Implement a non-blocking obstacle avoidance algorithm in embedded C++ that halts, reverses, surveys left/right clearance distances, and selects optimal escape headings when obstructions fall below 15 cm.",
      "Conduct physical trial-and-error stress tests to optimize ultrasonic detection range and fortify mechanical motor mount connections."
    ],
    
    myContributions: [
      "Led the physical hardware assembly, wiring harness routing, and power distribution bus integration across the Arduino Uno, motor shield, and battery pack.",
      "Implemented and tuned the Arduino C++ feedback control logic utilizing AFMotor, NewPing, and Servo libraries.",
      "Calibrated the 15 cm threshold trigger and reverse delay timing to ensure reliable deceleration without mechanical wheel slippage.",
      "Diagnosed and resolved motor detachment issues under chassis torque stresses through reinforced structural adhesive bonding and bracket stability.",
      "Co-authored the academic case study paper and presented the functional prototype demonstration at DHVSU."
    ],
    
    systemArchitectureDescription: "A dual 18650 Li-ion battery pack provides regulated 7.4V DC through an inline MS403 power switch to the motor driver shield. The Arduino Uno samples the HC-SR04 ultrasonic sensor via analog trigger/echo pins (A0/A1). If distance exceeds 15 cm, all 4 DC TT motors drive forward at PWM speed 190. When distance drops to <= 15 cm, the controller commands an emergency halt, reverses for 300ms, sweeps the servo left and right to sample alternative paths, and pivots towards the clearer bearing.",
    
    architectureDiagram: {
      type: "sensor-actuator",
      nodes: [
        { id: "bat", label: "2x 18650 Li-ion Battery (7.4V) + Switch", type: "sensor" },
        { id: "shield", label: "L293D Motor Driver Shield", type: "actuator" },
        { id: "mcu", label: "Arduino Uno (ATmega328P)", type: "mcu" },
        { id: "sonar", label: "HC-SR04 Ultrasonic Sensor (Trig A0 / Echo A1)", type: "sensor" },
        { id: "servo", label: "TowerPro SG90 Servo (Pin 10 Sweep Mount)", type: "actuator" },
        { id: "motors", label: "4x DC TT Geared Motors (4WD Wheels)", type: "actuator" }
      ],
      connections: [
        { from: "bat", to: "shield", label: "7.4V DC VCC / GND" },
        { from: "shield", to: "mcu", label: "Power & Control Bus" },
        { from: "mcu", to: "sonar", label: "40 kHz Sonic Pulse / Echo" },
        { from: "mcu", to: "servo", label: "PWM Angle (Left 180° / Right 0°)" },
        { from: "mcu", to: "shield", label: "Direction & Speed Signals" },
        { from: "shield", to: "motors", label: "H-Bridge High Current Output" }
      ]
    },
    
    components: [
      { name: "Arduino Uno R3", category: "Microcontroller", purpose: "Executes real-time control loop, timing routines, and obstacle evasion state machine." },
      { name: "L293D / Mod Arduino Motor Shield", category: "Hardware", purpose: "Dual H-bridge driver capable of driving 4 bidirectional DC motors with 1 kHz PWM speed control." },
      { name: "HC-SR04 Ultrasonic Distance Sensor", category: "Sensor", purpose: "Measures distance to barricades and walls by emitting 40 kHz acoustic pings and measuring echo time of flight." },
      { name: "TowerPro SG90 Micro Servo", category: "Actuator", purpose: "Pans the ultrasonic sensor across left and right bearings for panoramic spatial awareness." },
      { name: "4x DC TT Geared Motors & Rubber Wheels", category: "Actuator", purpose: "Delivers differential 4-wheel drive torque for omnidirectional rover maneuvering." },
      { name: "2x 18650 Rechargeable 3.7V Battery Pack", category: "Hardware", purpose: "Provides high-current 7.4V portable power for motors and logic circuitry." },
      { name: "Switch MS403 Mini AC 250V", category: "Hardware", purpose: "Provides physical emergency manual ON/OFF power regulation." }
    ],
    
    technicalImplementation: "The firmware orchestrates DC motor control, ultrasonic sonar polling, and servo orientation. The setup phase attaches the servo to digital pin 10, centers the head at 115 degrees, and samples baseline distance. During continuous execution, the algorithm compares front clearance against the 15 cm threshold. If a barricade is detected, the controller triggers moveStop(), backs up via moveBackward(), polls readPing() at angled servo orientations, and steers toward the maximum clearance vector.",
    
    codeSnippets: [
      {
        title: "NavguinoRover Obstacle Detection & Multi-Angle Steering Loop",
        language: "cpp",
        code: `#include <AFMotor.h> 
#include <NewPing.h>
#include <Servo.h> 

#define TRIG_PIN A0 
#define ECHO_PIN A1 
#define MAX_DISTANCE 200 
#define MAX_SPEED 190 // sets speed of DC motors
#define MAX_SPEED_OFFSET 20

NewPing sonar(TRIG_PIN, ECHO_PIN, MAX_DISTANCE); 
AF_DCMotor motor1(1, MOTOR12_1KHZ); 
AF_DCMotor motor2(2, MOTOR12_1KHZ);
AF_DCMotor motor3(3, MOTOR34_1KHZ);
AF_DCMotor motor4(4, MOTOR34_1KHZ);
Servo myservo; 

boolean goesForward = false;
int distance = 100;

void setup() {
  myservo.attach(10); 
  myservo.write(115); // Center sensor head
  delay(2000); 
  distance = readPing();
  delay(100);
}

void loop() {
  int distanceR = 0;
  int distanceL = 0;
  delay(40);

  if (distance <= 15) { // Barricade detection boundary
    moveStop();
    delay(100);
    moveBackward();
    delay(300);
    moveStop();
    delay(200);

    // Survey Right Path
    distanceR = lookRight();
    delay(200);

    // Survey Left Path
    distanceL = lookLeft();
    delay(200);

    // Direction Decision Logic
    if (distanceR >= distanceL) {
      turnRight();
      moveStop();
    } else {
      turnLeft();
      moveStop();
    }
  } else {
    moveForward();
  }
  distance = readPing();
}`,
        explanation: "Authentic Arduino Uno C++ code from DHVSU research paper implementing closed-loop ultrasonic distance evaluation, reverse buffer maneuvers, and directional servo scanning."
      }
    ],
    
    challengesAndDecisions: [
      {
        challenge: "Ultrasonic sensor false positives and beam clipping against slanted walls led to glancing corner collisions.",
        decision: "Augmented sensor detection bounds and implemented NewPing multi-sample averaging to filter spurious acoustic bounce-backs.",
        outcome: "Enhanced obstacle perception reliability with clean early detection before wall contact."
      },
      {
        challenge: "DC TT gearbox motors frequently detached from the acrylic chassis plate under high differential turning torque.",
        decision: "Reinforced chassis mounting using thermal adhesive fortifying and mechanical bracket stabilization.",
        outcome: "Eliminated motor detachment during abrupt rotational direction reversals."
      },
      {
        challenge: "Simultaneous 4-motor high torque startup caused voltage sag that intermittently reset the ATmega328P microcontroller.",
        decision: "Switched from standard 9V alkaline blocks to high-discharge dual 18650 Li-ion cells (7.4V) with isolated ground decoupling.",
        outcome: "Achieved robust power delivery with zero controller brownout resets."
      }
    ],
    
    testingAndValidation: "Evaluated across multiple indoor obstacle test courses with obstacles positioned at 5 cm, 15 cm, and 30 cm intervals. Rover successfully executed 100% collision-free avoidance maneuvers at a 15 cm threshold, accurately reversing and pivoting into open corridors.",
    
    resultsAndLimitations: {
      implemented: [
        "Fully operational 4WD autonomous rover prototype with integrated ultrasonic servo scanning head.",
        "Demonstrated closed-loop feedback and control system adhering to DHVSU CpE curriculum standards.",
        "Verified real-time obstacle avoidance with dynamic left/right clearance comparison."
      ],
      tested: [
        "Autonomous indoor corridor navigation through random obstacles.",
        "Multi-angle servo scanning accuracy across 0° to 180° sweep angles."
      ],
      limitations: [
        "Ultrasonic sensors have narrow acoustic cones; thin obstacles directly below the bumper may escape detection.",
        "Chassis relies on DC motor timing rather than closed-loop wheel encoders for precise angular dead-reckoning."
      ],
      futureWork: [
        "Integrate optical wheel encoders for PID closed-loop velocity and trajectory control.",
        "Add ESP32 or Bluetooth HC-05 module for telemetry logging and remote override."
      ]
    },
    
    lessonsLearned: [
      "Physical robotics teaches real-world lessons that simulation cannot replicate: mechanical vibrations, motor torque detachment, and acoustic reflections dictate design success.",
      "Hardware power rail decoupling is essential whenever inductive motor loads share power with digital microcontrollers."
    ],
    
    demoUrl: "",
    sourceUrl: "https://github.com/SerVerestaaa/navguino-rover",
    docUrl: "/documents/NavguinoRover_Case_Study_DHVSU.pdf",
    images: [
      { url: "/projects/navguino/navguino-thumb.jpg", caption: "NavguinoRover Assembled 4WD Autonomous Obstacle Avoidance Platform with Arduino Uno, L293D Shield, and HC-SR04 Ultrasonic Sensor", alt: "NavguinoRover Assembled Hardware Close-Up" },
      { url: "/projects/navguino/navguino-3.jpg", caption: "Chassis motor harness wiring, power switch integration, and Arduino Uno pin verification on laboratory bench", alt: "NavguinoRover chassis wiring and hardware verification" },
      { url: "/projects/navguino/navguino-4.jpg", caption: "Chassis reinforcement and DC TT gear motor mounting during physical prototype build", alt: "Chassis reinforcement and motor assembly" }
    ]
  },

  {
    id: "automated-trash-segregator",
    slug: "automated-trash-segregator",
    title: "Automated Trash Segregation System",
    subtitle: "Sensor-Driven Multi-Material Waste Sorting & Linear Selective Chute Rig for Campus Facilities",
    summary: "An automated waste management and segregation system engineered for DHVSU campus facilities utilizing an Arduino ATmega328P, inductive & capacitive proximity sensors, motorized linear selective chute carriage, ultrasonic bin capacity monitoring, and automated servo trapdoor actuation.",
    fullDescription: "Developed at Don Honorio Ventura State University (DHVSU), this Automated Trash Segregation System directly addresses campus waste disposal challenges faced by university cleaners and custodial personnel. Traditional undifferentiated refuse receptacles lead to mixed waste disposal, requiring labor-intensive, unsanitary manual sorting. To eliminate cross-contamination and streamline recycling workflows, our engineering team designed an electro-mechanical sorting station equipped with dual inductive and capacitive sensor arrays capable of classifying deposited materials into metal, plastic, and paper categories. A motorized linear chute carriage driven by a 12V DC gear motor and timing belt navigates along polished linear guide rails to position the intake chute over the designated bin. Once positioned, a micro-servo actuates a trapdoor release mechanism, dropping the waste into the proper receptacle. Three internal HC-SR04 ultrasonic sensors continuously monitor bin fill levels, automatically alerting custodial staff with audible buzzer notifications when any bin reaches capacity and pausing intake to prevent overflow.",
    category: "Robotics & Automation",
    tags: ["Arduino ATmega328P", "Robotics", "Embedded C++", "Inductive Sensor", "Capacitive Sensor", "Linear Actuation", "Servo Control", "Waste Segregation", "DHVSU"],
    status: "Implemented",
    timeframe: "2024",
    role: "Hardware Integrator & Control Logic Developer",
    teamDetails: "DHVSU Computer Engineering Project Team (Cyrus Clifford R. Aguas, John Paul E. Alfaro, Remiel R. Baking, Scarlet N. Cabrera, Jhosua Carl Camacho, Paolo Gabriel F. Cardeño, Elmer M. Cortez, Jeric Rance S. Cortez, Clarissa M. Cuyugan, Raiza Mae C. David, Trisha Veronica J. De Juan)",
    featured: true,
    visibility: "published",
    
    problemStatement: "At Don Honorio Ventura State University, campus waste disposal is impeded by undifferentiated refuse bins where students deposit mixed materials. School cleaners are burdened with manual waste sorting, leading to occupational health hazards, slow recycling turnaround, and overflowing bins. A dedicated, automated multi-material classification station was required to separate recyclable commodities at the point of disposal.",
    
    objectives: [
      "Design and fabricate a custom timber and aluminum structural frame accommodating three separate refuse compartments for metal, plastic, and paper.",
      "Implement a sensor array combining a 4mm inductive proximity sensor for metallic detection and a capacitive proximity sensor for dielectric differentiation of plastics and paper.",
      "Construct a motorized linear selective chute mechanism using stainless steel guide shafts, linear bearings, a timing pulley, and a 12V DC gear motor.",
      "Integrate a servo-driven trapdoor release system using sintra board panels to drop sorted waste into the aligned receptacle.",
      "Deploy ultrasonic sensors across all three bins to monitor volume fill levels and alert custodial staff via an active buzzer when any compartment is full.",
      "Design a custom PCB with LM7805 voltage regulation and optical isolation using KiCAD and double-sided copper clad etching."
    ],
    
    myContributions: [
      "Assisted in the structural frame construction, linear rail alignment, and mechanical carriage assembly.",
      "Wired the sensor harness connecting the inductive, capacitive, and ultrasonic sensors to the Arduino ATmega328P microcontroller.",
      "Collaborated on the embedded C++ control routines governing linear motor timing, limit switch homing, and servo trapdoor release sequencing.",
      "Participated in the chemical etching of the custom double-sided copper clad PCB utilizing ferric chloride.",
      "Conducted physical sorting trials with campus waste samples to calibrate sensor detection thresholds."
    ],
    
    systemArchitectureDescription: "Waste dropped into the intake chute is evaluated by inductive (metal) and capacitive (plastic/paper) sensors. The Arduino ATmega328P microcontroller identifies the material category, drives the 12V DC gear motor to position the selective chute over the designated bin via linear rails and limit switches, and triggers a servo motor to open the trapdoor. Ultrasonic sensors continuously monitor bin fill levels, activating an audible buzzer alarm when full.",
    
    architectureDiagram: {
      type: "sensor-actuator",
      nodes: [
        { id: "intake", label: "Selective Intake Chute", type: "sensor" },
        { id: "ind", label: "Inductive Sensor (Metal Detect)", type: "sensor" },
        { id: "cap", label: "Capacitive Sensor (Plastic/Paper)", type: "sensor" },
        { id: "mcu", label: "Arduino ATmega328P Controller", type: "mcu" },
        { id: "chute_motor", label: "12V DC Motor (Linear Rail Drive)", type: "actuator" },
        { id: "servo_door", label: "Servo Motor (Trapdoor Release)", type: "actuator" },
        { id: "bins", label: "3x Waste Bins (Metal/Plastic/Paper)", type: "logic" },
        { id: "sonar_fill", label: "Ultrasonic Bin Fill Sensors", type: "sensor" },
        { id: "buzzer", label: "Full Capacity Alert Buzzer", type: "actuator" }
      ],
      connections: [
        { from: "intake", to: "ind", label: "Metal Check" },
        { from: "intake", to: "cap", label: "Dielectric Reading" },
        { from: "ind", to: "mcu", label: "Digital Signal (Metal)" },
        { from: "cap", to: "mcu", label: "Analog/Digital (Plastic/Paper)" },
        { from: "mcu", to: "chute_motor", label: "Traverse to Bin" },
        { from: "mcu", to: "servo_door", label: "Open Trapdoor" },
        { from: "servo_door", to: "bins", label: "Deposit Waste" },
        { from: "bins", to: "sonar_fill", label: "Monitor Level" },
        { from: "sonar_fill", to: "buzzer", label: "Alarm if Full (>85%)" }
      ]
    },
    
    components: [
      { name: "Arduino ATmega328P Microcontroller", category: "Microcontroller", purpose: "The core logic processor sampling proximity sensors, coordinating horizontal chute alignment, and polling bin fullness." },
      { name: "Inductive Proximity Sensor (4mm)", category: "Sensor", purpose: "Electromagnetic induction sensor specifically detecting metallic objects (aluminum cans, bottle caps, foil)." },
      { name: "Capacitive Proximity Sensor", category: "Sensor", purpose: "Measures electrostatic capacitance changes to differentiate between plastic containers and paper waste." },
      { name: "HC-SR04 Ultrasonic Sensors (x3)", category: "Sensor", purpose: "Ranging transducers mounted inside each bin compartment to continuously monitor accumulated waste volume." },
      { name: "12V DC Miniature Gear Motor", category: "Actuator", purpose: "Drives the timing belt and pulley to position the selective chute carriage horizontally along the linear rails." },
      { name: "TowerPro Servo Motor & U-Bracket", category: "Actuator", purpose: "Actuates the sintra board bottom trapdoor of the intake box to drop waste into the aligned target bin." },
      { name: "Linear Rail Shaft Supports & Linear Bearings", category: "Hardware", purpose: "Provides low-friction, rigid horizontal traversal of the motorized sorting chute across the bins." },
      { name: "Micro Switches with Roller Levers (x3)", category: "Sensor", purpose: "Endstop limit switches enabling precise homing and position verification over each designated waste bin." },
      { name: "AC/DC 12V 5A Switching Power Supply", category: "Hardware", purpose: "Main AC-to-DC power supply, stepped down to 5V DC via an LM7805 voltage regulator for logic circuitry." },
      { name: "Custom Etched Double-Sided PCB", category: "Hardware", purpose: "Hand-etched copper clad board using ferric chloride, housing optocouplers, transistors, and terminal connectors." }
    ],
    
    technicalImplementation: "The firmware implements a sequential state machine governing material classification, linear positioning, and disposal. When waste is inserted into the intake chute, the inductive sensor is evaluated first; if high, the item is categorized as metal. If inactive, the capacitive sensor distinguishes plastic from paper based on calibrated dielectric thresholds. The controller energizes the 12V DC motor, driving the carriage along the linear rails until the corresponding bin's roller limit switch triggers. The servo motor swings the sintra trapdoor open to deposit the item, then returns to nominal. Meanwhile, ultrasonic sensors poll compartment depths at 10 Hz; if any bin exceeds 85% capacity, an active 5V buzzer alerts custodians and the system halts further intake until cleared.",
    
    codeSnippets: [
      {
        title: "Arduino C++ Multi-Sensor Waste Sorting & Linear Rail Positioning Routine",
        language: "cpp",
        code: `#include <Servo.h>

const int INDUCTIVE_PIN = 3;  // Metal detection (4mm)
const int CAPACITIVE_PIN = 4; // Plastic / Paper detection
const int LIMIT_SW_METAL = 5;
const int LIMIT_SW_PLASTIC = 6;
const int LIMIT_SW_PAPER = 7;

const int MOTOR_PWM = 9;
const int MOTOR_DIR = 8;
const int SERVO_PIN = 10;
const int BUZZER_PIN = 11;

Servo trapdoorServo;

enum WasteType { NONE, METAL, PLASTIC, PAPER };

WasteType detectMaterial() {
  if (digitalRead(INDUCTIVE_PIN) == LOW) { // Active Low
    return METAL;
  }
  if (digitalRead(CAPACITIVE_PIN) == HIGH) {
    // Calibrated dielectric threshold
    return PLASTIC;
  }
  return PAPER;
}

void moveToBin(int limitPin) {
  digitalWrite(MOTOR_DIR, HIGH); // Forward traversal
  analogWrite(MOTOR_PWM, 200);   // Moderate speed
  
  while (digitalRead(limitPin) == HIGH) {
    // Wait until roller limit switch contacts bin target
  }
  
  analogWrite(MOTOR_PWM, 0); // Stop carriage
}

void dischargeWaste() {
  trapdoorServo.write(90);  // Open trapdoor
  delay(1200);              // Allow item to drop
  trapdoorServo.write(0);   // Close trapdoor
  delay(500);
}

void setup() {
  pinMode(INDUCTIVE_PIN, INPUT_PULLUP);
  pinMode(CAPACITIVE_PIN, INPUT);
  pinMode(LIMIT_SW_METAL, INPUT_PULLUP);
  pinMode(LIMIT_SW_PLASTIC, INPUT_PULLUP);
  pinMode(LIMIT_SW_PAPER, INPUT_PULLUP);
  
  pinMode(MOTOR_PWM, OUTPUT);
  pinMode(MOTOR_DIR, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  
  trapdoorServo.attach(SERVO_PIN);
  trapdoorServo.write(0); // Closed position
}

void loop() {
  WasteType item = detectMaterial();
  
  if (item == METAL) {
    moveToBin(LIMIT_SW_METAL);
    dischargeWaste();
  } else if (item == PLASTIC) {
    moveToBin(LIMIT_SW_PLASTIC);
    dischargeWaste();
  } else if (item == PAPER) {
    moveToBin(LIMIT_SW_PAPER);
    dischargeWaste();
  }
  
  delay(100);
}`,
        explanation: "Embedded C++ routine coordinating inductive/capacitive material classification, motor traversal to targeted bin limit switches, and servo trapdoor release."
      }
    ],
    
    challengesAndDecisions: [
      {
        challenge: "Mechanical friction and binding along the horizontal traversal carriage under off-center load.",
        decision: "Installed precision linear rail shaft supports with linear ball bearings and a synchronized timing belt pulley assembly.",
        outcome: "Smooth, repeatable carriage movement across all three waste bins without motor stalling."
      },
      {
        challenge: "Distinguishing between thin paper sheets and lightweight plastic containers with overlapping dielectric responses.",
        decision: "Calibrated the capacitive sensor sensitivity potentiometer in conjunction with empirical dielectric response thresholds.",
        outcome: "Achieved reliable categorization between metallic, rigid plastic, and paper waste."
      },
      {
        challenge: "Preventing waste jamming and overflow when bins reach maximum capacity.",
        decision: "Integrated dedicated ultrasonic sensors in each compartment that trip a 5V buzzer alarm and pause the intake chute until emptied.",
        outcome: "Eliminated bin overfill and provided real-time maintenance alerts for campus cleaners."
      }
    ],
    
    testingAndValidation: "Unit testing was conducted for each individual subsystem: validating metal detection with aluminum cans, dielectric triggering with plastic cups and paper, motor traversal timing with limit switches, and ultrasonic depth measuring. Integrated testing across multiple sorting cycles confirmed consistent carriage alignment, reliable trapdoor release, and prompt full-bin buzzer alerts.",
    
    resultsAndLimitations: {
      implemented: [
        "Fully operational electro-mechanical automated trash segregation station.",
        "Motorized selective chute sliding mechanism on linear guide rails.",
        "Dual inductive/capacitive material discrimination and ultrasonic fill monitoring.",
        "Presented and documented as a BS Computer Engineering capstone at DHVSU (2024)."
      ],
      tested: [
        "Multi-material sorting accuracy across metal cans, plastic bottles, and paper sheets.",
        "Continuous carriage traversal and automated trapdoor actuation."
      ],
      limitations: [
        "Processes waste sequentially (one item at a time), which can throttle throughput during peak campus rush hours.",
        "Heavily soiled or composite materials (e.g. wax-coated paper or metal-lined foil pouches) require specialized multi-spectrum sensing."
      ],
      futureWork: [
        "Integrate an edge AI camera with lightweight YOLO object detection for visual waste verification.",
        "Add solar panel power harvesting with battery storage for outdoor campus installation."
      ]
    },
    
    lessonsLearned: [
      "Physical mechanical tolerances and guide rail alignment are as critical to system reliability as sensor firmware logic.",
      "Combining complementary sensor modalities (inductive + capacitive) overcomes single-sensor material discrimination blind spots."
    ],
    
    demoUrl: "",
    sourceUrl: "https://github.com/SerVerestaaa/automated-trash-segregator",
    docUrl: "/documents/Automated_Trash_Segregation_System_DHVSU.pdf",
    images: [
      { url: "/projects/trash-segregator/trash-segregator-rig-overhead.jpg", caption: "Completed automated trash segregation station showing wooden frame, stainless steel linear rail rods, timing belt drive, and motorized intake chute box with sensors", alt: "Automated Trash Segregator Top Overhead Hardware View" },
      { url: "/projects/trash-segregator/trash-segregator-assembly.jpg", caption: "Team members soldering, wiring control circuitry, and mounting limit switches during laboratory assembly", alt: "Trash Segregator Laboratory Assembly and Wiring" },
      { url: "/projects/trash-segregator/trash-segregator-team-outdoor.jpg", caption: "DHVSU Computer Engineering project team with the fully assembled automated waste segregation rig on campus", alt: "Project Team with Automated Trash Segregator Rig" },
      { url: "/projects/trash-segregator/trash-segregator-team-defense.jpg", caption: "Project presentation and demonstration before DHVSU College of Engineering and Architecture faculty", alt: "Project Presentation and Demonstration" }
    ]
  },

  {
    id: "cm-rest-house",
    slug: "cm-rest-house",
    title: "Online Web Reservation System for CM Private Rest House",
    subtitle: "Full-Stack PHP, MySQL & JavaScript Guest Booking & Resort Management Platform",
    summary: "A full-stack online reservation and advertisement web application engineered for CM Private Rest House (a private resort in Mexico, Pampanga) featuring guest booking modals, slot validation, an administrative reservation management dashboard with real-time status actions, and an on-site deployed MySQL database.",
    fullDescription: "The Online Web Reservation System for CM Private Rest House is an end-to-end full-stack web application designed and deployed for CM Private Rest House—a private resort located in Brgy. San Nicolas, Mexico, Pampanga. Prior to system deployment, the resort relied strictly on manual booking via phone calls, SMS, and in-person walk-ins. As visitor volume surged, the lack of centralized booking management caused scheduling conflicts, double-bookings, and missed reservations.\n\nDeveloped as our second-year Computer Engineering software capstone (BSCpE 2A - Group 3 at Don Honorio Ventura State University), our team engineered a custom responsive web application. The guest-facing portal features an interactive resort showcase with amenity galleries (swimming pool, function hall, full basketball court, and guest parking), transparent rates, a dynamic popup booking modal with 2-day advance reservation constraints, and slot validation (maximum 3 concurrent bookings). The backend, built using PHP and a normalized MySQL database via XAMPP, provides a password-protected administrative portal where the resort owner can review, filter, approve, reject, or delete reservations with colored status indicators (Pending, Confirmed, Rejected). The system was deployed on-site at the resort, followed by integration testing and a comprehensive 3-hour hands-on staff training session, earning formal client sign-off and commendation.",
    category: "Web & System Development",
    tags: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "Full-Stack", "Web Development", "XAMPP", "DHVSU"],
    status: "Implemented",
    timeframe: "May 2023",
    role: "Server-Side Developer & Quality Assurance Lead",
    teamDetails: "DHVSU BSCpE 2A - Group 3 (Remiel Baking, Kiel Andrea Basco [Project Manager], Rafael Bashan, Samantha Leila Bumanlag [Team Leader], Jhosua Carl Camacho, Paolo Gabriel Cardeño, Zedrix Kennedy Corpuz, Jeric Rance Cortez)",
    featured: true,
    visibility: "published",
    
    problemStatement: "CM Private Rest House faced severe operational bottlenecks relying entirely on unorganized manual reservation workflows via SMS, phone calls, and walk-ins. With limited resort staff, manual tracking led to scheduling clashes, unconfirmed slot reservations, and an inability to market accommodations digitally to prospective guests across Pampanga.",
    
    objectives: [
      "Design an interactive, responsive front-end landing page showcasing resort facilities, swimming pools, function hall, and rental rates.",
      "Implement an asynchronous JavaScript modal booking form enabling guests to request reservations at least 2 days in advance with slot-capping constraints.",
      "Architect a relational MySQL database schema via phpMyAdmin to securely store customer reservation records, dates, contact information, and special notes.",
      "Build a secure administrative authentication portal with session-based access control.",
      "Develop an admin management dashboard featuring real-time reservation status actions (Accept, Reject, Delete) with color-coded status badges.",
      "Conduct on-site software installation, system integration testing, and a 3-hour client training session at the CM Private Rest House facility in Mexico, Pampanga."
    ],
    
    myContributions: [
      "Engineered server-side PHP data-handling scripts (insert.php, database connection pools, and query validation).",
      "Co-designed the relational MySQL database schema in phpMyAdmin for user authentication and reservation tables.",
      "Implemented reservation status manipulation logic allowing resort management to approve, reject, or remove customer bookings.",
      "Led Quality Assurance (QA) and system integration testing, validating cross-browser form submissions and edge cases (e.g. advance date limits).",
      "Participated in the on-site system deployment and three-hour client training session with the resort owner at the Mexico, Pampanga facility."
    ],
    
    systemArchitectureDescription: "3-tier client-server web architecture: Front-end HTML/CSS/JavaScript with dynamic popup forms, server-side PHP handling request routing and business rules, and a relational MySQL database server managed via XAMPP for persistent data storage.",
    
    architectureDiagram: {
      type: "web-stack",
      nodes: [
        { id: "fe_guest", label: "Guest Frontend & Booking Modal (HTML/CSS/JS)", type: "ui" },
        { id: "php_insert", label: "Server-Side Script (insert.php / PHP Engine)", type: "mcu" },
        { id: "db_mysql", label: "Relational MySQL Database (reservation_data)", type: "cloud" },
        { id: "auth_admin", label: "Admin Authentication & Session Guard", type: "logic" },
        { id: "admin_dash", label: "Management Dashboard (Status Actions)", type: "ui" }
      ],
      connections: [
        { from: "fe_guest", to: "php_insert", label: "POST Reservation Data" },
        { from: "php_insert", to: "db_mysql", label: "INSERT INTO reservation_data" },
        { from: "auth_admin", to: "db_mysql", label: "Verify Admin Credentials" },
        { from: "db_mysql", to: "admin_dash", label: "Fetch Reservations & Status" },
        { from: "admin_dash", to: "db_mysql", label: "UPDATE Status (Accept / Reject)" }
      ]
    },
    
    components: [
      { name: "Guest Booking & Advertisement Portal", category: "Interface", purpose: "Responsive dark-theme frontend built with HTML5, CSS3, and JavaScript featuring facility galleries, transparent rates, and interactive popup modals." },
      { name: "Server-Side PHP Data Controller", category: "Software", purpose: "Backend scripts (insert.php) handling guest inputs, SQL sanitization, slot availability checking, and error responses." },
      { name: "MySQL Relational Database", category: "Database", purpose: "reservation_data and users tables storing customer profiles, booking dates, telephone contacts, and reservation status codes." },
      { name: "Admin Management Dashboard", category: "Interface", purpose: "Password-protected portal for resort managers to view, accept, reject, or purge reservation records in real time." },
      { name: "XAMPP Local Server Stack", category: "Hardware", purpose: "Apache web server and MySQL database server running on the resort workstation for local network operations." }
    ],
    
    technicalImplementation: "The front end implements modular sections (Overview, Accommodations, Facilities, Amenities, Contact Us) with a floating booking trigger button that launches a vanilla JavaScript modal. Datepicker attributes enforce client rules by rejecting booking dates less than 48 hours away. On form submission, data posts asynchronously to insert.php, which validates input parameters and checks existing bookings against the 3-reservation ceiling. Successful reservations are assigned a 'Pending' status. The administrative portal uses PHP session tokens to guard administrative routes. The reservation list utilizes conditional CSS classes to render status badges (green for Confirmed, red for Rejected, yellow for Pending), allowing the resort administrator to update booking state directly.",
    
    codeSnippets: [
      {
        title: "PHP Reservation Processing & 3-Slot Ceiling Validation (insert.php)",
        language: "php",
        code: `<?php
// insert.php - Processes guest booking popup form submission
require_once 'db_connect.php';

if (isset($_POST['insertdata'])) {
    $fname     = mysqli_real_escape_string($conn, $_POST['fname']);
    $lname     = mysqli_real_escape_string($conn, $_POST['lname']);
    $m_initial = mysqli_real_escape_string($conn, $_POST['minitial']);
    $email     = mysqli_real_escape_string($conn, $_POST['email']);
    $contact   = mysqli_real_escape_string($conn, $_POST['contact']);
    $res_date  = mysqli_real_escape_string($conn, $_POST['resdate']);
    $note      = mysqli_real_escape_string($conn, $_POST['note']);

    // Check slot availability (maximum 3 concurrent reservations per day)
    $check_query = "SELECT COUNT(*) as total FROM reservation_data WHERE ReservationDate = '$res_date' AND status != 'Rejected'";
    $check_result = mysqli_query($conn, $check_query);
    $row = mysqli_fetch_assoc($check_result);

    if ($row['total'] >= 3) {
        echo '<script>alert("Date is fully booked. Maximum 3 reservations allowed."); window.history.back();</script>';
        exit();
    }

    $query = "INSERT INTO reservation_data (\`fname\`, \`lname\`, \`minitial\`, \`email\`, \`contact\`, \`ReservationDate\`, \`note\`, \`status\`) 
              VALUES ('$fname', '$lname', '$m_initial', '$email', '$contact', '$res_date', '$note', 'Pending')";
    $query_run = mysqli_query($conn, $query);

    if ($query_run) {
        echo '<script>alert("Your Form has been sent.. Thank you!"); window.location.href="index.html";</script>';
    } else {
        echo '<script>alert("Data Not Saved"); window.history.back();</script>';
    }
}
?>`,
        explanation: "Backend PHP logic validating slot availability constraints (Phase 1 client requirements) and persisting reservation records into MySQL."
      },
      {
        title: "Frontend Booking Modal & 2-Day Advance Date Enforcement (script.js)",
        language: "javascript",
        code: `// Booking modal toggle and date constraint enforcement
const bookBtn = document.getElementById('bookNowBtn');
const modal = document.getElementById('reservationModal');
const closeBtn = document.querySelector('.close-modal');
const datePicker = document.getElementById('checkInDate');

bookBtn.addEventListener('click', () => {
  modal.style.display = 'block';
  
  // Enforce 2-day advance booking constraint (Phase 1 client requirement)
  const today = new Date();
  const minDate = new Date(today);
  minDate.setDate(today.getDate() + 2);
  
  const yyyy = minDate.getFullYear();
  const mm = String(minDate.getMonth() + 1).padStart(2, '0');
  const dd = String(minDate.getDate()).padStart(2, '0');
  datePicker.setAttribute('min', \`\${yyyy}-\${mm}-\${dd}\`);
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === modal) modal.style.display = 'none';
});`,
        explanation: "Vanilla JavaScript modal controller dynamically enforcing the mandatory 48-hour advance booking requirement."
      },
      {
        title: "Admin Reservation Status Action Handler (status_action.php)",
        language: "php",
        code: `<?php
// Handles resort administrator actions: Accept, Reject, or Delete
session_start();
require_once 'db_connect.php';

if (!isset($_SESSION['admin_user'])) {
    header("Location: login.php");
    exit();
}

if (isset($_GET['action']) && isset($_GET['id'])) {
    $id = intval($_GET['id']);
    $action = $_GET['action'];

    if ($action === 'accept') {
        $update = "UPDATE reservation_data SET status='Confirmed' WHERE id=$id";
        mysqli_query($conn, $update);
    } elseif ($action === 'reject') {
        $update = "UPDATE reservation_data SET status='Rejected' WHERE id=$id";
        mysqli_query($conn, $update);
    } elseif ($action === 'delete') {
        $delete = "DELETE FROM reservation_data WHERE id=$id";
        mysqli_query($conn, $delete);
    }
    header("Location: admin_dashboard.php");
    exit();
}
?>`,
        explanation: "Protected server-side script allowing resort management to toggle reservation statuses or delete records with session verification."
      }
    ],
    
    challengesAndDecisions: [
      {
        challenge: "Managing booking date collisions and overcrowding for limited resort facilities.",
        decision: "Implemented automated server-side queries restricting reservations to 3 groups per date and disallowing last-minute same-day bookings.",
        outcome: "Prevented scheduling overlaps and allowed resort staff adequate preparation time between guest visits."
      },
      {
        challenge: "The client lacked technical database experience and required an intuitive, frictionless management interface.",
        decision: "Developed a color-coded administrative table featuring instant single-click action buttons (Accept, Reject, Delete) and clear status tags.",
        outcome: "Resort owner easily managed and updated guest reservations without touching SQL or database consoles."
      },
      {
        challenge: "Deploying and operationalizing the web system on-site with zero internet reliance.",
        decision: "Configured an on-premise local server stack utilizing XAMPP (Apache and MySQL) and conducted a comprehensive 3-hour on-site training session.",
        outcome: "System was immediately put into live operation by resort staff in Mexico, Pampanga."
      }
    ],
    
    testingAndValidation: "Executed functional testing across all user-facing forms, popup modals, and admin actions. Conducted integration testing between PHP endpoints and the MySQL database in phpMyAdmin. Successfully passed on-site deployment and integration tests with the resort owner at CM Private Rest House in Mexico, Pampanga, receiving signed client approval.",
    
    resultsAndLimitations: {
      implemented: [
        "Fully functional online reservation and marketing web application for CM Private Rest House.",
        "Interactive guest booking popup form with automated 2-day advance constraints.",
        "Password-protected administrative management dashboard with real-time status actions.",
        "On-site deployment, system integration, and 3-hour staff training session in Mexico, Pampanga.",
        "Official client sign-off and commendation from resort management (May 2023)."
      ],
      tested: [
        "Cross-browser testing across Google Chrome, Brave, Firefox, Edge, and Safari.",
        "Database load testing and concurrent reservation capacity limits (3-slot cap)."
      ],
      limitations: [
        "Initial version was deployed locally on the resort network; payments were verified manually via phone/cash rather than automated payment gateway APIs."
      ],
      futureWork: [
        "Integrate automated cloud hosting with PayMongo / GCash digital payment gateway integration.",
        "Add automated SMS notification dispatch (Semaphore API) for real-time guest booking confirmations."
      ]
    },
    
    lessonsLearned: [
      "Translating non-technical client requirements into working software requires agile phases and transparent feedback loops.",
      "Hands-on user training and deployment support are just as vital to project success as clean code architecture."
    ],
    
    demoUrl: "",
    sourceUrl: "https://github.com/SerVerestaaa/cm-private-resthouse-reservation",
    docUrl: "/documents/Online_Web_Reservation_System_CM_Rest_House.pdf",
    images: [
      { url: "/projects/cm-rest-house/cm-rest-house-thumb.jpg", caption: "CM Private Rest House Web Application Landing Page ('Chill & Relax - Your Private Getaway') with Navigation and Booking Action", alt: "CM Private Rest House Web Homepage" },
      { url: "/projects/cm-rest-house/cm-rest-house-booking-modal.jpg", caption: "Interactive 'Make A Reservation' Guest Booking Popup Modal with Date and Accommodation Selection", alt: "Guest Reservation Popup Form" },
      { url: "/projects/cm-rest-house/cm-rest-house-facilities.jpg", caption: "Resort Facilities Showcase Grid: Basketball Court, Function Hall, Parking Lot, and Swimming Pools", alt: "Resort Facilities Grid" },
      { url: "/projects/cm-rest-house/cm-rest-house-rates-pool.jpg", caption: "Rates & Freebies Showcase Section Highlighting the Resort Swimming Pool and Amenities", alt: "Rates and Swimming Pool Section" },
      { url: "/projects/cm-rest-house/cm-rest-house-function-hall.jpg", caption: "Function Hall Accommodations Preview with Event Space Gallery", alt: "Function Hall Accommodation" },
      { url: "/projects/cm-rest-house/cm-rest-house-admin-dashboard.png", caption: "Administrative Reservation Management Dashboard with Colored Status Badges (Accepted, Rejected, Pending)", alt: "Admin Reservation List and Action Portal" },
      { url: "/projects/cm-rest-house/cm-rest-house-database-phpmyadmin.png", caption: "MySQL Relational Database Schema and reservation_data Table in phpMyAdmin via XAMPP", alt: "MySQL Database phpMyAdmin View" },
      { url: "/projects/cm-rest-house/cm-rest-house-contact.jpg", caption: "Contact Us Message and Inquiries Section for Prospective Resort Guests", alt: "Contact Us Messaging Form" },
      { url: "/projects/cm-rest-house/cm-rest-house-client-deployment.jpg", caption: "On-Site Software Installment and System Integration at CM Private Rest House with the Client", alt: "On-Site Software Deployment at Resort" },
      { url: "/projects/cm-rest-house/cm-rest-house-client-training.jpg", caption: "Three-Hour Hands-On Client Training Session on the Admin Server Dashboard", alt: "Client Training Session at Resort" }
    ]
  },

  {
    id: "editorial-layout-portfolio",
    slug: "editorial-layout-portfolio",
    title: "Editorial Layout & Publication Design Portfolio",
    subtitle: "School Newspaper Layouts (Dyaryo) · TAGSIBOL School Publication Organization · RSPC Competition & Desktop Publishing",
    summary: "A curated archive of print and publication layout work from 2017–2020: school newspaper (dyaryo) issues designed in Adobe InDesign, collaborative desktop publishing training layouts, RSPC competition spreads, and TAGSIBOL school-publication features. Dyaryo means newspaper in Filipino, TAGSIBOL is the school publication organization, and RSPC is the competition.",
    fullDescription: "Long before embedded systems and computer vision became my daily focus, I was composing pages. As school newspaper layout editor for three years, I used Adobe InDesign to design newspaper pages and publication layouts. Dyaryo is the Filipino word for newspaper; TAGSIBOL is the school publication organization; RSPC refers to the competition, not a publication name. I also served as layout lead for collaborative desktop publishing (regional qualifier), designing readable, high-impact spreads under real deadlines—with writers, photographers, and advisers depending on consistent grids and clear typography.\n\nThat editorial craft expanded into graphics design (campaign materials, feature layouts, and publication art direction) and became the bridge to front-end development: structuring information, choosing type scale, balancing whitespace, and guiding the reader's eye—whether the canvas is newsprint or a browser viewport.\n\nThis case study collects representative PDF layouts from that period (2018–2019 samples plus an in-progress TAGSIBOL spread). Each file is preserved as originally exported for print and competition submission.",
    category: "Graphic Design & Editorial",
    tags: ["Layout Design", "Desktop Publishing", "Typography", "Dyaryo", "TAGSIBOL", "RSPC", "Editorial Design", "Visual Hierarchy"],
    status: "Implemented",
    timeframe: "2017 – 2020",
    role: "Lead Layout Editor & Publication Designer",
    teamDetails: "School Publication Staff · Collaborative Desktop Publishing Team · Advisers & Editorial Peers",
    featured: true,
    visibility: "published",

    problemStatement: "Student publications must deliver dense school news and feature stories in a format that is scannable, visually consistent, and print-ready—often with limited tools, tight turnaround, and multiple contributors. Without strong layout discipline, pages become cluttered, stories lose hierarchy, and collaborative competition entries fail to communicate a unified visual identity.",

    objectives: [
      "Establish repeatable grid systems and masthead styles for recurring newspaper (Dyaryo) issues.",
      "Design training and competition spreads for collaborative desktop publishing (including RSPC layout work).",
      "Balance photography, headlines, pull quotes, and body copy for readability at arm's length.",
      "Prepare export-ready PDFs suitable for school printing and regional submission.",
      "Carry publication design principles forward into digital graphics and, later, front-end interface work."
    ],

    myContributions: [
      "Served as School Newspaper Layout Editor for three years (2017–2020), owning final page composition for multiple Dyaryo releases.",
      "Acted as Layout Editor for Collaborative Desktop Publishing entries that reached regional qualifier level.",
      "Designed feature spreads, section fronts, and intensive-training practice layouts (Dyaryo No. 2 series).",
      "Produced RSPC collaborative layout studies and cluster-style feature pages (2019 Cluster edition).",
      "Continued visual design on TAGSIBOL publication spreads (archived work-in-progress sample included)."
    ],

    systemArchitectureDescription: "Editorial workflow: story and asset intake → grid and template selection → typographic hierarchy assignment → image cropping and placement → adviser review → PDF export for print or competition submission. The same staged pipeline mirrors modern UI work: content model → layout system → component styling → review → publish.",

    architectureDiagram: {
      type: "web-stack",
      nodes: [
        { id: "content", label: "Stories, Photos & Adviser Brief", type: "sensor" },
        { id: "grid", label: "Grid / Master Page Templates", type: "logic" },
        { id: "type", label: "Typography & Hierarchy Rules", type: "logic" },
        { id: "layout", label: "Layout Editor Composition", type: "ui" },
        { id: "export", label: "Print-Ready PDF Export", type: "cloud" }
      ],
      connections: [
        { from: "content", to: "grid", label: "Assign Section Template" },
        { from: "grid", to: "type", label: "Headline / Body Scale" },
        { from: "type", to: "layout", label: "Place Assets & Columns" },
        { from: "layout", to: "export", label: "Preflight & PDF Output" }
      ]
    },

    components: [
      { name: "Dyaryo School Newspaper Issues", category: "Interface", purpose: "Recurring news pages with masthead, columns, and feature sections (e.g., October 2 edition)." },
      { name: "Intensive Training — Dyaryo No. 2", category: "Interface", purpose: "Practice publication layout for desktop publishing training and skill development." },
      { name: "RSPC New Layout Study", category: "Interface", purpose: "Collaborative desktop publishing layout prepared for RSPC-related competition work." },
      { name: "2019 Cluster Feature Spread", category: "Interface", purpose: "Cluster-themed editorial feature demonstrating multi-element composition." },
      { name: "TAGSIBOL Publication Spread", category: "Interface", purpose: "In-progress layout sample from the TAGSIBOL publication series." },
      { name: "Editorial Spread Collection (Untitled-1)", category: "Interface", purpose: "Additional composite layout study showcasing typography and image integration." }
    ],

    technicalImplementation: "Layouts were composed in a desktop publishing workflow (master pages, baseline grids, paragraph styles, and linked text frames), then exported to press-ready PDF. Design decisions prioritized legible body type sizes, consistent gutters, clear headline contrast, and photographic focal points aligned to grid intersections—principles that map directly to CSS grid, spacing tokens, and typographic scale in modern front-end systems.",

    challengesAndDecisions: [
      {
        challenge: "Multiple contributors submitting stories and photos with inconsistent lengths and aspect ratios.",
        decision: "Built reusable master templates and strict style rules for headlines, captions, and column counts.",
        outcome: "Faster turnaround per issue and a recognizable visual identity across Dyaryo releases."
      },
      {
        challenge: "Translating print composition skills into digital product design later in college.",
        decision: "Treated web pages as editorial spreads—hierarchy first, decoration second—when building client sites and this portfolio.",
        outcome: "Smoother transition from graphics design to HTML/CSS and React layout work."
      }
    ],

    testingAndValidation: "Layouts were reviewed by publication advisers and peers before printing or competition submission. Readability checks included arm's-length proofing, column length balance, and print PDF preflight for embedded fonts and image resolution.",

    resultsAndLimitations: {
      implemented: [
        "Three years as School Newspaper Layout Editor with multiple archived Dyaryo PDF issues.",
        "Regional-qualifier collaborative desktop publishing layout experience.",
        "Six portfolio PDF samples hosted in this repository with page previews.",
        "Documented design-to-engineering career arc on About and Experience pages."
      ],
      tested: [
        "Adviser and staff review cycles before school printing.",
        "Competition-oriented layout submission for collaborative desktop publishing."
      ],
      limitations: [
        "Archived files reflect student publication tools and workflows from 2017–2020; not all TAGSIBOL spreads were finalized (unfinished sample included intentionally).",
        "Original native project files (e.g., InDesign) were not retained—PDF exports are the preserved source of truth."
      ],
      futureWork: [
        "Recreate select spreads as responsive web editorial templates in Next.js for interactive portfolio viewing.",
        "Publish a short design-system note linking print grid rules to CSS layout tokens used in this site."
      ]
    },

    lessonsLearned: [
      "Strong engineering UIs start with the same questions as print layout: what should the reader see first, second, and third?",
      "Constraints (deadlines, fixed page sizes, team edits) teach decision-making that helps in agile software delivery too."
    ],

    demoUrl: "",
    sourceUrl: "",
    docUrl: "/documents/editorial/2018-dyaryo-october-2.pdf",
    images: [
      {
        url: "/projects/editorial-layout/2018-dyaryo-october-2-preview.png",
        caption: "Dyaryo — October 2 issue (school newspaper layout)",
        alt: "Preview of Dyaryo October 2 newspaper layout",
        documentUrl: "/documents/editorial/2018-dyaryo-october-2.pdf"
      },
      {
        url: "/projects/editorial-layout/2018-dyaryo-intensive-training-no2-preview.png",
        caption: "Intensive Training — Dyaryo No. 2 practice edition",
        alt: "Preview of Dyaryo intensive training layout",
        documentUrl: "/documents/editorial/2018-dyaryo-intensive-training-no2.pdf"
      },
      {
        url: "/projects/editorial-layout/2018-new-layout-rspc-preview.png",
        caption: "New Layout — RSPC collaborative desktop publishing study",
        alt: "Preview of RSPC new layout spread",
        documentUrl: "/documents/editorial/2018-new-layout-rspc.pdf"
      },
      {
        url: "/projects/editorial-layout/2018-editorial-spread-preview.png",
        caption: "Editorial spread composition study (2018)",
        alt: "Preview of 2018 editorial spread layout",
        documentUrl: "/documents/editorial/2018-editorial-spread.pdf"
      },
      {
        url: "/projects/editorial-layout/2019-cluster-preview.png",
        caption: "2019 Cluster feature spread",
        alt: "Preview of 2019 Cluster publication layout",
        documentUrl: "/documents/editorial/2019-cluster.pdf"
      },
      {
        url: "/projects/editorial-layout/tagsibol-unfinished-preview.png",
        caption: "TAGSIBOL publication spread (work in progress, archived sample)",
        alt: "Preview of TAGSIBOL unfinished layout",
        documentUrl: "/documents/editorial/tagsibol-unfinished.pdf"
      }
    ]
  },

  {
    id: "autosonic-car-accessories",
    slug: "autosonic-car-accessories",
    title: "Autosonic Car Accessories Website",
    subtitle: "Responsive Business Profile Site for a Pampanga Automotive Retailer — DHVSU Web Development Project",
    summary: "A multi-page HTML/CSS/JavaScript business website for Autosonic Car Accessories (Mexico, Pampanga): product catalog, installation services gallery, contact form with Google Maps, and a dark automotive design system. Built with Samantha Leila Bumanlag for Engr. Yuen A. Nicdao (BSCpE 2-A, 2023).",
    fullDescription: "Autosonic Car Accessories is a local automotive parts retailer and care-service shop at SEAOIL Filling Station, Lagundi, Mexico, Pampanga (beside SM Pampanga), owned by Jayson Velasco. For our DHVSU Computer Engineering web-development course under Engr. Yuen A. Nicdao, Samantha Leila Bumanlag and I designed and built a public business-profile website that could replace a Facebook-only storefront.\n\nThe final site is a five-page static front end (Home, Products, Services, Contact, About) with a shared design system: navy/cyan/gold tokens, Outfit + Poppins + Kaushan Script typography, AOS scroll animations, Owl Carousel product sliders, a mobile hamburger nav, a star-rating modal, and a contact form with embedded Google Maps. Photography and product shots from the shop itself populate featured accessories (garnish sets, rain visors, stepsills, roller lids, mags) and vehicle-specific installation examples (Fortuner, Ford Ranger, Hilux, Jimny, Navara).\n\nThis project sits on the same path as my editorial layout work: visual hierarchy, photography, and brand identity—translated into clickable, responsive web pages.",
    category: "Web & System Development",
    tags: ["HTML5", "CSS3", "JavaScript", "jQuery", "AOS", "Owl Carousel", "Responsive Design", "UI Design", "DHVSU"],
    status: "Implemented",
    timeframe: "2023",
    role: "Front-End Developer & UI / Layout Designer",
    teamDetails: "DHVSU BSCpE 2-A (Jhosua Carl N. Camacho, Samantha Leila L. Bumanlag) | Adviser: Engr. Yuen A. Nicdao | Client: Autosonic Car Accessories / Jayson Velasco",
    featured: true,
    visibility: "published",

    problemStatement: "Autosonic operated as a walk-in and Facebook-driven shop with no dedicated website. Customers needed a scannable catalog of accessories, proof of installation work on popular pickups, shop location, and a way to message the team—without relying solely on social media. The DHVSU web-development brief required an interactive, responsive business profile covering Home, About, Services, Products, and Contact.",

    objectives: [
      "Deliver a branded homepage with tagline, featured products, service guarantees, and installation case photos.",
      "Build a products catalog with category carousels (roller lids, mags, garnishes, visors, and vehicle-specific accessory sets).",
      "Document shop services and completed installs (Ranger, Fortuner, Hilux, Jimny, Navara) with overlay descriptions.",
      "Provide Contact with form fields, shop hours, email/phone, social links, and an embedded Google Map of the Mexico, Pampanga branch.",
      "Present About Us with the owner's statement, team photography, and why-choose-us messaging.",
      "Keep the layout interactive and responsive (animations, mobile nav, rating modal) per the course proposal."
    ],

    myContributions: [
      "Co-authored the 2023 DHVSU web-development project proposal with Samantha Leila Bumanlag for Autosonic Car Accessories.",
      "Designed the visual system (dark automotive palette, gold/cyan accents, typography, and CSS custom properties) drawing on prior layout-editor skills.",
      "Implemented multi-page HTML structure, shared navigation, and responsive product/service grids using shop photography.",
      "Wired front-end interactions: sticky nav, AOS animations, Owl Carousel sliders, rating modal, toast feedback, and contact form markup.",
      "Integrated client assets (logo, product shots, install photos, About portraits) into a consistent publication-style page composition."
    ],

    systemArchitectureDescription: "Static multi-page front end: shared CSS design tokens and navigation across five HTML documents. Client-side JavaScript (jQuery, AOS, Owl Carousel) handles motion and carousels. Product and service imagery is served from a local images/ folder. Contact uses a client-side form plus a Google Maps iframe; social CTAs deep-link to the shop's Facebook and Instagram.",

    architectureDiagram: {
      type: "web-stack",
      nodes: [
        { id: "pages", label: "5 HTML Pages (Home / Products / Services / Contact / About)", type: "ui" },
        { id: "css", label: "accs.css Design Tokens & Layout System", type: "logic" },
        { id: "js", label: "JS Interactions (Nav, AOS, Carousel, Modal)", type: "mcu" },
        { id: "media", label: "Shop Photography & Product Catalog Assets", type: "sensor" },
        { id: "maps", label: "Google Maps Embed + Facebook / Instagram CTAs", type: "cloud" }
      ],
      connections: [
        { from: "media", to: "pages", label: "Catalog & Install Photos" },
        { from: "css", to: "pages", label: "Shared Visual Language" },
        { from: "js", to: "pages", label: "Motion & Interactivity" },
        { from: "pages", to: "maps", label: "Contact & Social Conversion" }
      ]
    },

    components: [
      { name: "Home (Autosonic.html)", category: "Interface", purpose: "Hero, featured products with prices, delivery guarantees, why-choose-us, sample installs, anniversary offer, brand logos." },
      { name: "Products Page", category: "Interface", purpose: "Category carousels and accessory grids (roller lids, mags, visors, garnishes, vehicle full-sets)." },
      { name: "Services Page", category: "Interface", purpose: "Facilities messaging plus installation/service photography (body kits, tints, roller lids, bed liners)." },
      { name: "Contacts Page", category: "Interface", purpose: "Inquiry form, shop hours, email/phone, social icons, Google Maps embed of the Mexico, Pampanga branch." },
      { name: "About Us Page", category: "Interface", purpose: "CEO statement (Jayson Velasco), team photos, and brand story." },
      { name: "accs.css Design System", category: "Software", purpose: "CSS custom properties for color, type, spacing, shadows, and component layouts across all pages." },
      { name: "Client Photography Library", category: "Interface", purpose: "Shop product shots and completed-install photos used as the site's visual catalog." }
    ],

    technicalImplementation: "Pages share accs.css tokens (--clr-dark, --clr-accent cyan, --clr-gold) and a mobile-first nav that collapses behind a hamburger. AOS animates section entry; Owl Carousel powers product category sliders; jQuery toggles a solid nav background after 50px of scroll. A rating modal on Home collects star selection with toast confirmation. Contact fields are validated in the browser; location is an iframe to the Autosonic Google Maps listing. Footer credits the student team (Sam & Machi) and the 2024 Autosonic brand.",

    codeSnippets: [
      {
        title: "Autosonic CSS Design Tokens (accs.css)",
        language: "css",
        code: `:root {
  --clr-dark:      #050A1A;
  --clr-mid:       #0D1530;
  --clr-surface:   #111827;
  --clr-card:      #151f35;
  --clr-accent:    #1ECBE1;
  --clr-accent-2:  #0a9fb8;
  --clr-gold:      #F0A500;
  --clr-red:       #E63946;
  --clr-light:     #F4F7FF;
  --clr-muted:     #8A94A6;

  --grad-hero:     linear-gradient(135deg, rgba(5,10,26,0.85) 0%, rgba(13,21,48,0.75) 100%);
  --grad-accent:   linear-gradient(135deg, #1ECBE1, #0a9fb8);

  --ff-heading: 'Outfit', 'Poppins', sans-serif;
  --ff-body:    'Poppins', sans-serif;
  --ff-brand:   'Kaushan Script', cursive;
}`,
        explanation: "Shared design tokens from the final Autosonic stylesheet—dark automotive surfaces with cyan/gold accents used across Home, Products, Services, Contact, and About."
      },
      {
        title: "Navbar, Scroll State, Rating Modal & Toast (Home)",
        language: "javascript",
        code: `AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic' });

const navLinks = document.getElementById('navLinks');
function showNavbar() { navLinks.style.right = '0'; }
function hideNavbar() { navLinks.style.right = '-280px'; }

$(window).scroll(function () {
  $('nav').toggleClass('black', $(window).scrollTop() > 50);
});

document.getElementById('submit-rating').addEventListener('click', function () {
  const selected = document.querySelector('.star.active');
  if (selected) {
    modal.style.display = 'none';
    showToast('Thank you for your rating! ⭐');
  } else {
    showToast('Please select a star rating first.', true);
  }
});`,
        explanation: "Client-side interactions from the final Home page: AOS, mobile drawer nav, scroll-triggered nav contrast, and the customer rating modal."
      }
    ],

    challengesAndDecisions: [
      {
        challenge: "The shop had a large, uneven photo library (product stills, install shots, logos) and no existing web brand system.",
        decision: "Built a CSS token layer first, then composed pages like editorial spreads—hero, catalog grid, proof-of-work gallery, then conversion (contact/map).",
        outcome: "A consistent dark automotive look that still feels like a catalog rather than a generic template."
      },
      {
        challenge: "Course requirements demanded interactivity and responsiveness without a backend CMS.",
        decision: "Kept the site static HTML/CSS/JS with carousels, AOS, a rating modal, and a Maps embed, linking bookings to the live Facebook page.",
        outcome: "Met the proposal scope (Home, About, Services, Products, Contact) while staying deployable as a simple file set."
      }
    ],

    testingAndValidation: "Pages were reviewed across desktop and mobile viewports for nav collapse, carousel swipe, form required fields, and map embed. Photography was checked against the live shop catalog (featured prices and install packages such as Fortuner 2018 and Ford Ranger 2023).",

    resultsAndLimitations: {
      implemented: [
        "Five-page responsive business website with shared CSS design system.",
        "Product catalog and vehicle-specific installation galleries using shop photography.",
        "Contact form, hours, and Google Maps pin for the Mexico, Pampanga branch.",
        "DHVSU 2023 web-development proposal submitted to Engr. Yuen A. Nicdao."
      ],
      tested: [
        "Responsive navigation and section animations.",
        "Product carousel and rating-modal interaction on Home."
      ],
      limitations: [
        "Static front end: contact form does not persist to a server database; inquiries were intended to continue via Facebook/phone.",
        "Inventory and prices are authored in HTML, not a live product database."
      ],
      futureWork: [
        "Connect the contact form to email or a lightweight CMS.",
        "Add a searchable product inventory with stock flags for roller lids, mags, and garnishes."
      ]
    },

    lessonsLearned: [
      "A real client's photography is stronger than stock images—if you impose a grid and type scale the way you would on a newspaper spread.",
      "Front-end work for a local business is conversion design: catalog, social proof (installs), then map and message."
    ],

    demoUrl: "",
    sourceUrl: "",
    docUrl: "/documents/Autosonic_Web_Development_Proposal_DHVSU.pdf",
    images: [
      { url: "/projects/autosonic/logo.png", caption: "Autosonic Car Accessories brand mark used as favicon, nav lockup, and offer graphic", alt: "Autosonic Car Accessories logo" },
      { url: "/projects/autosonic/banner.jpg", caption: "Homepage hero / banner photography for the shop identity", alt: "Autosonic website banner" },
      { url: "/projects/autosonic/feature-shop.jpg", caption: "Why Choose Us feature image — shop floor and team at work", alt: "Autosonic shop feature photograph" },
      { url: "/projects/autosonic/garnish-set.jpg", caption: "Featured product — Garnish Set (₱2,800) from the Home catalog", alt: "Garnish set product photo" },
      { url: "/projects/autosonic/rain-visor.png", caption: "Featured product — Rain Visor (₱1,500)", alt: "Rain visor product photo" },
      { url: "/projects/autosonic/product-rollerlid.png", caption: "Products catalog — roller lid category used on the Products page carousel", alt: "Roller lid product graphic" },
      { url: "/projects/autosonic/product-mags.png", caption: "Products catalog — mags and wheels category", alt: "Mags product graphic" },
      { url: "/projects/autosonic/product-navara-fullset.png", caption: "Vehicle-specific accessory set — Nissan Navara full-set package", alt: "Navara full accessory set" },
      { url: "/projects/autosonic/service-fortuner.jpg", caption: "Sample service — Fortuner 2018 (mags & tire, bear rack, visor, garnish, grill)", alt: "Fortuner 2018 installation" },
      { url: "/projects/autosonic/service-ranger-xl.jpg", caption: "Sample service — Ford Ranger XL 4×4 2023 with roller lid and bed matting", alt: "Ford Ranger XL 2023 installation" },
      { url: "/projects/autosonic/service-ranger-raptor.jpg", caption: "Sample service — Ford Ranger 2023 facelift-to-Raptor package", alt: "Ford Ranger Raptor-look installation" },
      { url: "/projects/autosonic/ford-ranger-2023.jpg", caption: "Shop photography — Ford Ranger 2023 used across service storytelling", alt: "Ford Ranger 2023 at Autosonic" },
      { url: "/projects/autosonic/nissan-navara-2023.jpg", caption: "Shop photography — Nissan Navara 2023", alt: "Nissan Navara 2023 at Autosonic" },
      { url: "/projects/autosonic/about-team.jpg", caption: "About Us — team / shop photography from the About page", alt: "Autosonic team photograph" },
      { url: "/projects/autosonic/ceo-jayson-velasco.png", caption: "About Us — Jayson Velasco, Founder & CEO", alt: "Portrait of Jayson Velasco, Autosonic CEO" }
    ]
  },
  {
    id: "ember-email-customer-support",
    slug: "ember-email-customer-support",
    title: "Email Customer Support Work Simulation",
    subtitle: "50-ticket practice in customer-first replies, order research, and escalation",
    summary: "An Ember Academy Remote Ready training simulation covering order updates, shipping and tracking, returns, product questions, billing concerns, and sensitive cases. Each exercise pairs a customer-facing email with an internal action note and escalation decision.",
    fullDescription: "This completed email-support work simulation was part of Ember Academy's Remote Ready virtual-assistant training led by Joemar Ernn Emberna. Across 50 practice tickets, I drafted calm, clear replies for common e-commerce situations such as unfulfilled orders, tracking delays, missing deliveries, address changes, returns, product questions, payment concerns, and sensitive issues. The exercise emphasizes checking the known order or policy facts before responding, setting realistic expectations, documenting the next internal action, and escalating cases that need a specialist or supervisor. This is training work, not paid client support.",
    category: "Virtual Assistance & Customer Support",
    tags: ["Ember Academy", "Remote Ready", "Email Support", "Ticket Triage", "Order Research", "Escalation Notes", "Customer Care"],
    status: "Training Simulation",
    timeframe: "Ember Academy Remote Ready training",
    role: "Customer Support Trainee",
    teamDetails: "Training led by Joemar Ernn Emberna at Ember Academy; simulated e-commerce support cases, not client work.",
    featured: true,
    visibility: "published",
    problemStatement: "Email support needs to acknowledge the customer's concern while staying accurate about fulfillment, delivery, refund, and warranty policies. A reply should not promise an outcome before the relevant order status or policy has been checked, and the internal team needs a useful record of what to do next.",
    objectives: [
      "Respond to simulated customer emails with a clear, empathetic, and professional tone.",
      "Separate known order facts from assumptions and explain what can be confirmed.",
      "Identify the appropriate internal follow-up for each ticket.",
      "Recognize when a case needs escalation instead of an unsupported promise.",
      "Handle sensitive information carefully and request only the details needed to investigate."
    ],
    myContributions: [
      "Completed 50 written e-commerce customer-support ticket exercises.",
      "Drafted customer-facing email responses for shipping, tracking, delivery, order changes, returns, and product concerns.",
      "Added an internal action note to make the next owner or follow-up explicit.",
      "Marked cases that required fulfillment, payments, privacy, policy-exception, or supervisor review.",
      "Practiced protecting personal and payment information in sensitive support scenarios."
    ],
    systemArchitectureDescription: "For each simulated ticket, review the customer's stated issue and the available order or policy facts, draft a customer-facing response, record the internal next step, and decide whether to resolve, monitor, or escalate. The workflow keeps external messaging distinct from internal handling notes.",
    components: [
      { name: "Customer email queue", category: "Interface", purpose: "The 50 simulated customer messages used to practice reading for the core issue and urgency." },
      { name: "Response and tone checklist", category: "Software", purpose: "A repeatable review for empathy, clarity, factual accuracy, and realistic expectations before sending." },
      { name: "Internal action note", category: "Database", purpose: "Records the order check, monitoring step, policy review, or team handoff required after the response." },
      { name: "Escalation decision guide", category: "Software", purpose: "Separates standard replies from cases needing fulfillment, billing, privacy, or supervisor review." }
    ],
    technicalImplementation: "I worked each ticket as a small support workflow: identify the question, verify what the scenario establishes, write a direct response in plain language, and add a separate internal note describing the next action. I avoided guaranteeing shipping, refunds, address changes, or compensation where the scenario called for a check or review first.",
    challengesAndDecisions: [
      {
        challenge: "Customers may ask for a definite outcome when the available order information does not support one yet.",
        decision: "Acknowledge the concern, state what is known, explain the next check, and avoid promising an unverified result.",
        outcome: "Responses stay helpful without misrepresenting order or policy status."
      },
      {
        challenge: "Routine tickets and privacy, payment, or liability concerns need different handling.",
        decision: "Record the internal action separately and escalate sensitive or exception cases to the appropriate owner.",
        outcome: "The customer reply remains focused while the internal risk or follow-up is visible."
      }
    ],
    testingAndValidation: "Completed the 50-ticket training simulation. The written set includes a customer-facing reply, internal action note, and escalation decision for each scenario.",
    resultsAndLimitations: {
      implemented: [
        "50 practice customer-support tickets answered in email format.",
        "Separate internal follow-up and escalation notes for the simulated cases.",
        "Original portfolio workflow illustration created to summarize the approach."
      ],
      tested: [
        "Practiced shipping, tracking, delivery, return, billing, product, and sensitive-information scenarios.",
        "Reviewed responses for factual boundaries, tone, and an actionable next step."
      ],
      limitations: [
        "Training simulation only; no live customer inbox, order system, or client account was used.",
        "The supplied academy exercise document is not republished on this portfolio."
      ],
      futureWork: [
        "Create a redacted response library organized by ticket type and escalation path.",
        "Practice using a live help-desk platform with approved client policies and workflows."
      ]
    },
    lessonsLearned: [
      "Empathy works best when paired with precise facts and a clear next step.",
      "A good support reply and a useful internal note serve different audiences and should not be mixed together.",
      "Privacy, payment, and compensation concerns need careful escalation rather than improvised promises."
    ],
    images: [
      { url: "/projects/ember-email-support.svg", caption: "Original portfolio illustration of a ticket queue, customer reply, and internal follow-up workflow.", alt: "Illustrated email support training workflow with fictional sample ticket categories" }
    ]
  },
  {
    id: "ember-property-management",
    slug: "ember-property-management-guest-ops",
    title: "Property Management & Guest Messaging Simulation",
    subtitle: "50 guest scenarios across pre-booking, upcoming stays, and active reservations",
    summary: "An Ember Academy Remote Ready practice project focused on guest communication, listing research, reservation questions, troubleshooting, prioritization, and escalation for property-management support.",
    fullDescription: "This property-management work simulation was completed as part of Ember Academy's Remote Ready virtual-assistant training led by Joemar Ernn Emberna. It contains 50 guest-message scenarios, moving from pre-booking and upcoming-stay questions to current-guest requests. The exercises practice checking listing or location information before answering, tailoring recommendations to the guest's situation, following the house information, and quickly routing access, safety, or other urgent issues to the responsible person. This is a training exercise, not operational work for a real property or host.",
    category: "Property Management & Guest Experience",
    tags: ["Ember Academy", "Remote Ready", "Property Management", "Guest Communication", "Listing Research", "Issue Triage", "Virtual Assistant"],
    status: "Training Simulation",
    timeframe: "Ember Academy Remote Ready training",
    role: "Property Management Trainee",
    teamDetails: "Training led by Joemar Ernn Emberna at Ember Academy; simulated guest and property scenarios, not client work.",
    featured: true,
    visibility: "published",
    problemStatement: "Guest questions can range from simple amenity and arrival details to time-sensitive access, maintenance, or safety concerns. Reliable support requires checking the listing or approved house information, communicating only verified details, adapting the response to the guest, and escalating issues that cannot safely be resolved by message alone.",
    objectives: [
      "Classify incoming messages by booking stage, guest need, and urgency.",
      "Research property, amenity, neighborhood, and travel questions before answering.",
      "Write clear, guest-friendly replies with practical options and realistic expectations.",
      "Use approved reservation or house information rather than guessing access details.",
      "Identify urgent access, safety, and maintenance cases for prompt escalation."
    ],
    myContributions: [
      "Worked through 50 simulated guest-message scenarios.",
      "Researched and answered pre-booking and upcoming-stay questions about amenities, arrival, local travel, and nearby services.",
      "Drafted responses to current-guest requests using a research-first or answer-directly approach as appropriate.",
      "Prioritized urgent access and safety scenarios for escalation rather than inventing reservation-specific instructions.",
      "Recorded the source or verification needed before giving property-specific guidance."
    ],
    systemArchitectureDescription: "Triage each message by whether the guest is researching, arriving, or currently staying; verify the answer against the listing or approved house information; send a concise, personalized reply; and route unresolved, access-sensitive, safety, or urgent issues to the property manager.",
    components: [
      { name: "Guest message queue", category: "Interface", purpose: "The simulated inbox of pre-booking, upcoming-stay, and current-guest questions." },
      { name: "Listing and local research notes", category: "Database", purpose: "A record of the source checked for amenities, arrival options, neighborhood details, and travel guidance." },
      { name: "House information and reservation details", category: "Software", purpose: "The approved reference for property instructions; sensitive access details are not guessed from public information." },
      { name: "Urgency and escalation checklist", category: "Software", purpose: "Routes access, safety, and time-sensitive maintenance issues to the responsible property contact." }
    ],
    technicalImplementation: "For each practice scenario, identify the guest's immediate need and booking stage, choose whether to answer directly, research first, or escalate, then draft a helpful reply based on the stated source. For access-sensitive or emergency cases, avoid guessing and direct the issue to the responsible contact promptly.",
    challengesAndDecisions: [
      {
        challenge: "A guest needs help quickly, but public listing information may not include private entry instructions or reservation-specific details.",
        decision: "Do not infer access codes or the correct entrance; ask for the approved details or escalate to the responsible property contact.",
        outcome: "The response avoids unsafe guesses while giving the guest a clear route to help."
      },
      {
        challenge: "Local recommendations and travel estimates can be misleading if they are not verified or tailored to the guest.",
        decision: "Check the available listing or location information and qualify estimates with practical context.",
        outcome: "Answers are more useful without presenting research-based estimates as guarantees."
      }
    ],
    testingAndValidation: "Completed the 50-scenario property-management simulation, covering questions before arrival and requests from current guests. Each response records the action type and the information source or escalation needed.",
    resultsAndLimitations: {
      implemented: [
        "50 simulated guest scenarios answered or routed by action and priority.",
        "Research-first notes for listing, local-area, amenity, and travel questions.",
        "Original portfolio illustration of the guest triage workflow."
      ],
      tested: [
        "Practiced pre-booking, arrival, amenity, local-area, active-stay, access, and urgent issue scenarios.",
        "Checked replies for personalization, verified details, and a clear next step."
      ],
      limitations: [
        "Training simulation only; no live guest messages, reservation system, property, or host account was handled.",
        "The supplied academy exercise document is not republished on this portfolio."
      ],
      futureWork: [
        "Build a property-specific digital house guide and message templates with owner-approved information.",
        "Practice logging requests and handoffs in a property-management platform."
      ]
    },
    lessonsLearned: [
      "Guest support depends on both warm communication and accurate property-specific information.",
      "Research-first is important when the answer depends on location, availability, or listing policy.",
      "Access and safety concerns should be escalated quickly instead of answered from assumptions."
    ],
    images: [
      { url: "/projects/ember-property-guest-ops.svg", caption: "Original portfolio illustration of guest-message stages, research, and urgency-based escalation.", alt: "Illustrated property-management guest workflow for a training simulation" }
    ]
  },
  {
    id: "hydro-flask-social-content",
    slug: "hydro-flask-social-content",
    title: "Hydro Flask Brand Check & Social Content",
    subtitle: "Brand research and lifestyle-led promotional graphics for the 32 oz Wide Mouth bottle",
    summary: "A graphic-design and social-content sample pairing a quick Hydro Flask brand check with two visual concepts: a dark, lifestyle-led 'Stay Consistent, Stay Hydrated' post and a clean product-led bottle promotion.",
    fullDescription: "This sample combines my Hydro Flask Task 1 Quick Brand Check with two social graphic concepts. The research exercise identified Hydro Flask's reusable drinkware and outdoor/everyday lifestyle positioning, described the brand as adventurous, reliable, and stylish, and reviewed its brief, upbeat caption style. I applied those observations to a lifestyle creative featuring the 32 oz Wide Mouth bottle and a separate product-led promotional layout. These are portfolio samples created in response to a brand-check exercise; they are not represented as commissioned, approved, or published by Hydro Flask.",
    category: "Graphic Design & Editorial",
    tags: ["Graphic Design", "Social Media", "Hydro Flask", "Brand Research", "Lifestyle Marketing", "Product Promotion", "Instagram Creative"],
    status: "Concept",
    timeframe: "Hydro Flask Task 1 brand-check exercise",
    role: "Graphic Design & Social Content Trainee",
    teamDetails: "Portfolio sample based on a brand-check exercise; not commissioned, approved, or published by Hydro Flask.",
    featured: true,
    visibility: "published",
    problemStatement: "A product-focused social graphic needs to feel consistent with the brand while showing how the product fits a real lifestyle. The accompanying brand-check task called for identifying the audience, describing the brand personality and colors, reviewing its social content and caption voice, and applying those observations to promotional creative.",
    objectives: [
      "Research Hydro Flask's product range, likely audience, brand personality, and social content themes.",
      "Translate the brief's adventurous, reliable, and stylish brand qualities into a lifestyle-led graphic.",
      "Create a complementary product-focused bottle promotional layout.",
      "Keep the product, headline, brand mark, and supporting copy legible in portrait social-post formats.",
      "Clearly present the work as a sample and avoid implying brand approval or campaign performance."
    ],
    myContributions: [
      "Completed the Hydro Flask quick brand-check exercise, reviewing the product range, target audience, brand descriptors, content themes, and caption tone.",
      "Created a dark lifestyle-led portrait creative with the headline 'Stay Consistent, Stay Hydrated' and the supporting line 'Built for the grind. One workout at a time.'",
      "Created a second product-led portrait promotion featuring the 32 oz Wide Mouth bottle, splash imagery, and the line 'Cold. Hot. Ready for your day.'",
      "Used contrasting visual treatments to explore lifestyle storytelling and direct product presentation.",
      "Prepared the graphics as portfolio samples rather than claiming official brand work."
    ],
    systemArchitectureDescription: "The work moves from a quick brand audit to two complementary creative directions: an athlete-focused lifestyle post emphasizing consistency and hydration, and a product-focused post highlighting the 32 oz Wide Mouth bottle. Both use concise headlines and portrait compositions intended for social feeds.",
    components: [
      { name: "Hydro Flask Task 1 Quick Brand Check", category: "Database", purpose: "Brand research notes covering products, audience, personality, social content themes, and caption voice." },
      { name: "Lifestyle social creative", category: "Interface", purpose: "Portrait graphic connecting a workout and hydration message with an active lifestyle." },
      { name: "Product promotional creative", category: "Interface", purpose: "Portrait product layout featuring the 32 oz Wide Mouth bottle, water splash, and concise day-use tagline." },
      { name: "Social copy direction", category: "Software", purpose: "Short, optimistic headline and supporting copy informed by the brand-check exercise." }
    ],
    technicalImplementation: "I reviewed the brief and organized its observations into audience, personality, visual identity, content themes, and voice. I then developed two portrait-format concepts with different communication goals: the first uses a human lifestyle image, strong headline, and compact supporting copy; the second centers the bottle against a light background with water imagery and a short product line.",
    challengesAndDecisions: [
      {
        challenge: "A lifestyle post needs to communicate its message over a dark photograph without losing the subject or product.",
        decision: "Use a high-contrast cream headline and keep the supporting workout copy grouped near the lower-left area.",
        outcome: "The main message reads clearly while the portrait and bottle remain visible."
      },
      {
        challenge: "Two promotional graphics can feel unrelated when they use different photography and backgrounds.",
        decision: "Keep the product name and hydration theme present while giving the lifestyle and product-led executions distinct layouts.",
        outcome: "The samples demonstrate two approaches to social promotion without suggesting they were published as one official campaign."
      }
    ],
    testingAndValidation: "Reviewed both supplied portrait graphics for headline hierarchy, product visibility, copy legibility, and alignment with the brand-check observations. No official brand review, live publishing, or engagement testing is claimed.",
    resultsAndLimitations: {
      implemented: [
        "Completed quick brand-check analysis covering audience, personality, and social content.",
        "Lifestyle-led 'Stay Consistent, Stay Hydrated' social graphic.",
        "Product-led 32 oz Wide Mouth bottle promotional graphic."
      ],
      tested: [
        "Checked the headline and supporting copy against the portrait layouts.",
        "Reviewed product visibility and contrast in both visual directions."
      ],
      limitations: [
        "Training/sample work only; no Hydro Flask commission, endorsement, approval, or publication is implied.",
        "No reach, engagement, conversion, or sales results are available or claimed."
      ],
      futureWork: [
        "Refine the layouts against current official brand guidelines if supplied for a client brief.",
        "Prepare alternate feed, story, and carousel crops with platform-specific captions.",
        "Use approved product photography and review campaign performance only if the work is officially commissioned and published."
      ]
    },
    lessonsLearned: [
      "A short brand audit helps turn broad identity words into concrete visual and copy choices.",
      "Lifestyle storytelling and product-led promotion can support different social-content goals.",
      "Portfolio samples should distinguish personal work from official brand campaigns."
    ],
    images: [
      { url: "/projects/hydro-flask-lifestyle-post.png", caption: "Lifestyle-led social post concept: 'Stay Consistent, Stay Hydrated' with workout-focused supporting copy.", alt: "Hydro Flask lifestyle post concept showing a woman with a bottle and workout hydration headline" },
      { url: "/projects/hydro-flask-brand-promo.jpg", caption: "Product-led promotional layout for the 32 oz Wide Mouth bottle with water-splash imagery.", alt: "Hydro Flask 32 oz Wide Mouth bottle promotional graphic with water splash and product tagline" }
    ]
  }
] satisfies CaseStudy[]).sort((a, b) => {
  const aIndex = preferredProjectOrder.indexOf(a.id);
  const bIndex = preferredProjectOrder.indexOf(b.id);

  if (aIndex === -1 && bIndex === -1) return 0;
  if (aIndex === -1) return 1;
  if (bIndex === -1) return -1;
  return aIndex - bIndex;
});
