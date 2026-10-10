import { EngineeringNote } from '@/types/portfolio';

export const notesData: EngineeringNote[] = [
  {
    slug: "building-repeatable-camera-capture-pipelines",
    title: "Building a Repeatable Camera-Capture Pipeline for an Edge-AI Prototype",
    date: "2026-10-10",
    readTime: "6 min read",
    summary: "Lessons from the aNAILytics Raspberry Pi kiosk: why controlled illumination, consistent image framing, explicit preprocessing, and cautious result presentation matter in a computer-vision prototype.",
    category: "Computer Vision",
    tags: ["Raspberry Pi", "OpenCV", "EfficientNetB0", "Image Processing", "Edge AI"],
    published: true,
    content: `
### Why capture conditions belong in the design

A computer-vision pipeline starts before the model runs. Camera position, focus, lighting, reflections, and subject placement all affect the pixels presented to the model. If those conditions vary between captures, the software may see differences caused by the setup rather than by the feature it is intended to analyze.

In the aNAILytics student prototype, the capture workflow combines a Raspberry Pi camera, a guided touchscreen interface, and controlled LED illumination. The project description specifies a 224 × 224 model input and a dedicated inspection chamber. Those choices make capture and preprocessing part of the system design—not just an image-model detail.

### A practical pipeline

1. **Guide the capture:** Show where and how to position the subject, and make the required framing visible in the interface.
2. **Stabilize the scene:** Keep the camera distance and illumination arrangement consistent. Avoid glare and changing ambient light where possible.
3. **Check the input:** Detect missing, blurred, clipped, or poorly framed images before inference. Ask for another capture instead of silently processing a low-quality frame.
4. **Preprocess explicitly:** Apply the same crop, resize, color-channel order, numeric range, and normalization used during training.
5. **Keep the result traceable:** Record the model version and preprocessing configuration alongside the result so a displayed output can be reproduced.

### Example preprocessing checklist

\`\`\`python
def prepare_for_model(image, input_size=(224, 224)):
    if image is None or image.size == 0:
        raise ValueError("No image was captured")

    # Use the same color order and normalization as the training pipeline.
    rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    resized = cv2.resize(rgb, input_size, interpolation=cv2.INTER_AREA)
    batch = resized.astype("float32") / 255.0
    return np.expand_dims(batch, axis=0)
\`\`\`

This is an illustrative fragment; the correct color order and normalization must match the model's actual training and deployment pipeline.

### Validate the complete capture-to-display path

Test representative good and poor captures under the lighting and positioning conditions the device is intended to handle. Check that quality problems are detected, preprocessing stays consistent, and the interface describes model output accurately. A model confidence score is not a clinical diagnosis.

For health-related applications, dataset provenance, subject-level data splits, representative evaluation, clinical review, privacy, and applicable regulatory requirements need independent attention. A classroom prototype should not be used to make healthcare decisions or replace qualified clinicians.

### Takeaways

- Repeatable images depend on mechanics, lighting, user guidance, and software working together.
- Make preprocessing explicit and identical between training and inference.
- Reject poor-quality input instead of presenting an unqualified result.
- Clearly label health-related outputs as research or prototype results unless the system has the required evidence and authorization for clinical use.
`
  },
  {
    slug: "server-side-reservation-validation-and-capacity",
    title: "Validating Reservation Dates and Capacity on the Server",
    date: "2026-10-10",
    readTime: "6 min read",
    summary: "A design note from the CM Private Rest House booking project on enforcing advance-booking rules, capacity limits, and reservation status in the backend rather than trusting the browser.",
    category: "Web Development",
    tags: ["PHP", "MySQL", "Reservations", "Server Validation", "Transactions"],
    published: true,
    content: `
### Browser checks help users; server checks protect data

A booking form can disable unavailable dates or show a helpful validation message, but those checks run in a visitor's browser and can be bypassed. The server must validate every submitted reservation before storing it.

The CM Private Rest House project used a guest booking flow with an advance-date rule, a limit on concurrent reservations, and an administrative workflow for pending, confirmed, and rejected requests. These rules belong in backend logic as well as the interface so that every client follows the same policy.

### Validate a request before writing

For each submitted booking, the server should:

1. Parse the date using a strict expected format and reject invalid calendar dates.
2. Apply the booking window using the business's defined timezone and policy.
3. Validate required contact fields and enforce reasonable input lengths.
4. Re-check availability and the capacity rule against current database state.
5. Store the request with an explicit initial status, such as \`Pending\`.
6. Return a clear result without exposing database errors or internal details.

Use prepared statements for values and a database transaction for related reads and writes:

\`\`\`php
$pdo->beginTransaction();

try {
    // Lock or otherwise serialize the relevant availability record.
    // Re-check capacity inside this transaction.
    // Insert the reservation using a prepared statement.
    $insert = $pdo->prepare(
        'INSERT INTO reservations (guest_name, booking_date, status)
         VALUES (:guest_name, :booking_date, :status)'
    );
    $insert->execute([
        ':guest_name' => $guestName,
        ':booking_date' => $bookingDate,
        ':status' => 'Pending',
    ]);

    $pdo->commit();
} catch (Throwable $error) {
    $pdo->rollBack();
    throw $error;
}
\`\`\`

The locking or uniqueness strategy depends on the schema and capacity model. A simple count followed by an insert can still overbook if two requests arrive at the same time; the availability check and reservation write need an atomic design.

### Treat reservation states as a workflow

Keep the allowed states explicit and validate transitions on the server. For example, only an authorized manager should be able to confirm or reject a pending request. Do not rely on hiding dashboard buttons as access control: protect each state-changing endpoint with server-side authentication and authorization.

### Test edge cases

Test the earliest allowed date, past dates, invalid date strings, full capacity, repeated submissions, concurrent requests, unauthorized status changes, and database failures. Also confirm that the guest sees a useful message when a request is pending rather than implying it is already confirmed.

### Takeaways

- Client-side validation improves usability; server-side validation is authoritative.
- Re-check capacity atomically to avoid race-condition overbooking.
- Use prepared statements, explicit status transitions, and server-side authorization.
- Clearly distinguish a submitted request from a confirmed reservation.
`
  },
  {
    slug: "latched-alarm-states-and-manual-reset",
    title: "Modeling a Latched Alarm and Manual Reset in an Embedded Prototype",
    date: "2026-10-10",
    readTime: "5 min read",
    summary: "A state-machine walkthrough based on the Arduino gas-detection project: separate startup, monitoring, alarm, and reset states, and make output behavior explicit.",
    category: "Embedded Systems",
    tags: ["Arduino", "C++", "State Machines", "MQ-2", "Testing"],
    published: true,
    content: `
### Why an alarm should be a state, not a one-time condition

In a sensor demonstration, a threshold crossing can trigger a short output pulse and then disappear from view as the reading changes. A latched alarm keeps the system in an explicit alarm state until an operator performs the intended reset action.

The Arduino gas-detection project uses an MQ-2 module, display, buzzer, relay-controlled valve demonstration, and physical reset input. Its manual-reset behavior can be described clearly as a state machine, which makes both implementation and testing easier to reason about.

### Define the states and transitions

- **STARTUP:** Initialize inputs and outputs into documented states; do not interpret startup readings as calibrated measurements.
- **MONITORING:** Read the sensor and evaluate application-specific criteria.
- **ALARM_LATCHED:** Keep the alarm indication active and require a deliberate reset action.
- **RESET_CHECK:** Debounce the button and verify that reset conditions are satisfied before returning to monitoring.

\`\`\`cpp
enum SystemState {
  STARTUP,
  MONITORING,
  ALARM_LATCHED,
  RESET_CHECK
};

SystemState state = STARTUP;

void updateSystem(bool sensorTrigger, bool resetPressed) {
  switch (state) {
    case STARTUP:
      // Complete initialization and the project's documented stabilization checks.
      state = MONITORING;
      break;

    case MONITORING:
      if (sensorTrigger) {
        state = ALARM_LATCHED;
      }
      break;

    case ALARM_LATCHED:
      if (resetPressed) {
        state = RESET_CHECK;
      }
      break;

    case RESET_CHECK:
      // Apply debounce and any required operator/environment checks here.
      state = MONITORING;
      break;
  }
}
\`\`\`

This is a state-transition example, not deployable gas-control firmware. Output polarity, relay behavior, reset policy, sensor stabilization, and fault handling must be specified for the exact circuit.

### Make outputs deliberate

Choose and document the output state for boot, reset, sensor fault, and power loss. Whether a relay's energized or de-energized state opens or closes a valve depends on the actual hardware. Never assume a software label such as \`SAFE\` guarantees a safe physical result; verify the complete output path on a bench and document what happens when a wire, sensor, controller, or supply fails.

### Test transitions, not just thresholds

Test startup, alarm entry, a noisy or bouncing reset button, repeated trigger readings, sensor disconnection, and power cycling while latched. Check that the displayed state, buzzer, indicator, and relay output agree with the defined state. Keep the sensor criterion illustrative until it is established through an appropriate calibration process.

### Safety boundary

The project is an educational prototype, not a certified gas detector or valve safety controller. Do not connect it as the sole protective device on a real gas supply. Use certified equipment and qualified safety engineering for real installations.
`
  },
  {
    slug: "tf-luna-lidar-raspberry-pi-integration",
    title: "Interfacing TF-Luna LiDAR with Raspberry Pi 5 over Serial UART in Python",
    date: "2024-08-15",
    readTime: "6 min read",
    summary: "A practical guide to reading TF-Luna 9-byte UART frames on a Raspberry Pi, validating checksums, handling serial timeouts, and treating signal strength as a measurement-quality indicator.",
    category: "Embedded Systems",
    tags: ["Raspberry Pi", "LiDAR", "Python", "Serial UART", "Robotics"],
    published: true,
    content: `
### Overview

The TF-Luna is a compact, low-cost single-point laser rangefinder using Time-of-Flight (ToF) principles. When building embedded robotics and obstacle detection systems, accurate real-time distance measurements are essential. This article walks through configuring serial UART on Raspberry Pi 5 and parsing TF-Luna binary packets cleanly in Python.

### Hardware Wiring

Connect the TF-Luna to the Raspberry Pi 5 GPIO header as follows. Share ground, and confirm the sensor UART signal levels are 3.3 V-compatible before connecting to Pi GPIO; the sensor's power input voltage and UART logic voltage are separate specifications.

| TF-Luna Pin | RPi 5 Pin | Function |
| ----------- | --------- | -------- |
| VCC (Pin 1) | Pin 2 / 4 | 5V Power |
| GND (Pin 2) | Pin 6     | Ground   |
| TXD (Pin 3) | Pin 10    | RXD (GPIO 15 - UART RX) |
| RXD (Pin 4) | Pin 8     | TXD (GPIO 14 - UART TX) |

> **Note:** UART device names and setup vary by Raspberry Pi OS release and configuration. Enable the required hardware UART, disable any serial login console on that interface, then confirm the assigned device (often exposed through \`/dev/serial0\`) before opening it.

### Data Packet Structure

In its common standard output format, the TF-Luna sends 9-byte frames at 115,200 baud. Confirm the configured output format and baud rate for your sensor. A standard frame starts with two header bytes \`0x59 0x59\`:

1. \`Byte 0\`: Header (\`0x59\`)
2. \`Byte 1\`: Header (\`0x59\`)
3. \`Byte 2\`: Distance Low Byte (\`Dist_L\`)
4. \`Byte 3\`: Distance High Byte (\`Dist_H\`)
5. \`Byte 4\`: Signal Strength Low Byte (\`Strength_L\`)
6. \`Byte 5\`: Signal Strength High Byte (\`Strength_H\`)
7. \`Byte 6\`: Temperature Low Byte (\`Temp_L\`)
8. \`Byte 7\`: Temperature High Byte (\`Temp_H\`)
9. \`Byte 8\`: Checksum (\`Low 8 bits of Sum(Byte 0 to 7)\`)

### Python Parser Code

\`\`\`python
import serial
class TFLuna:
    def __init__(self, port='/dev/serial0', baudrate=115200):
        self.ser = serial.Serial(port, baudrate=baudrate, timeout=1)

    def read_frame(self):
        frame = bytearray()
        while True:
            byte = self.ser.read(1)
            if not byte:
                return None, None, None  # Serial timeout; caller can retry.

            frame.extend(byte)
            while len(frame) >= 2 and frame[:2] != b'\\x59\\x59':
                del frame[0]

            if len(frame) < 9:
                continue

            candidate = frame[:9]
            checksum = sum(candidate[:8]) & 0xFF
            if checksum == candidate[8]:
                distance = candidate[2] | (candidate[3] << 8)
                strength = candidate[4] | (candidate[5] << 8)
                temperature = (candidate[6] | (candidate[7] << 8)) / 8.0 - 256.0
                del frame[:9]
                return distance, strength, temperature

            # Drop one byte and search again in case the header was misaligned.
            del frame[0]

if __name__ == '__main__':
    sensor = TFLuna()
    print("Listening to TF-Luna LiDAR...")
    while True:
        d, s, t = sensor.read_frame()
        if d is not None:
            print(f"Distance: {d} cm | Strength: {s} | Temp: {t:.1f}°C")
\`\`\`

### Key Takeaways

- Verify the 8-bit checksum and handle timeouts or malformed frames before using measurements.
- Signal strength is useful for judging measurement quality, but a fixed cutoff (such as 100) is not universal; establish limits for the sensor configuration, target, and environment.
- Validate the UART device and voltage levels on the actual Raspberry Pi and sensor revision before powering the system.
`
  },
  {
    slug: "mq2-sensor-calibration-and-warmup",
    title: "Understanding MQ-2 Gas Sensor Calibration and Baseline Warm-Up in Embedded Firmware",
    date: "2024-06-10",
    readTime: "5 min read",
    summary: "How MQ-2 startup stabilization differs from calibration, why a fixed ADC threshold is not a gas concentration measurement, and how to model warm-up without blocking firmware.",
    category: "Electronics",
    tags: ["Arduino", "Sensors", "C++", "Electronics", "Calibration"],
    published: true,
    content: `
### The Semiconductor Gas Sensing Principle

MQ-series sensors such as the MQ-2 use a heated tin-dioxide (SnO₂) sensing element. Its resistance changes with combustible gases, but also depends on temperature, humidity, heater condition, circuit values, and sensor history. A raw analog value is not directly a gas concentration.

The load resistor and sensor form a measurement circuit. Converting ADC readings to sensor resistance requires the actual circuit values; estimating concentration additionally requires a suitable calibration procedure and the sensor's response curves. Module-to-module variation matters.

### Why the Warm-Up Phase Matters

After power-on, readings can drift while the heater and sensing element stabilize. Do not treat a short delay as calibration or as proof that the sensor is ready for accurate concentration estimates. Initial conditioning requirements can be substantially longer and depend on the exact sensor and its manufacturer documentation.

Allow the application to represent startup as an explicit state, collect a baseline only under documented conditions, and define thresholds from validated calibration data—not a copied ADC number.

### Modeling a Non-Blocking Startup State

This example demonstrates elapsed-time state handling only. The duration is a project-specific placeholder, not an MQ-2 warm-up or calibration recommendation:

\`\`\`cpp
enum SystemState { SENSOR_STARTUP, SENSOR_MONITORING };
SystemState currentState = SENSOR_STARTUP;
unsigned long startTime = 0;
const unsigned long STARTUP_INTERVAL = 120000; // Example only; set from validated requirements.

void setup() {
  Serial.begin(9600);
  startTime = millis();
}

void loop() {
  unsigned long now = millis();
  
  if (currentState == SENSOR_STARTUP) {
    if (now - startTime >= STARTUP_INTERVAL) {
      currentState = SENSOR_MONITORING;
    }
  } else if (currentState == SENSOR_MONITORING) {
    int sensorVal = analogRead(A0);
    // Log and evaluate against application-specific, calibrated criteria.
    Serial.println(sensorVal);
  }
}
\`\`\`

### Summary

- A non-blocking startup state keeps other firmware tasks responsive, but it does not calibrate the sensor or establish a reliable gas threshold.
- MQ-2 modules are not substitutes for certified gas alarms or safety systems. Do not use this demonstration to control a gas valve or as the sole means of leak detection; use appropriately certified equipment and qualified system design.
- Temperature, humidity, airflow, supply stability, sensor aging, and contamination can affect readings. Record test conditions and validate the complete measurement circuit.
`
  },
  {
    slug: "navguino-rover-obstacle-avoidance-state-machine",
    title: "Planning a Servo-Swept Ultrasonic Obstacle-Avoidance State Machine for a 4WD Rover",
    date: "2024-11-20",
    readTime: "7 min read",
    summary: "A prototype approach to servo-swept ultrasonic obstacle avoidance, with practical limits around measurement timing, servo calibration, missing echoes, and motor-power noise.",
    category: "Robotics",
    tags: ["Arduino", "Robotics", "C++", "Sensors", "State Machines", "Embedded Systems"],
    published: true,
    content: `
### Background & The 4WD Mobile Challenge

Autonomous navigation on a compact four-wheel-drive skid-steer chassis has practical sensing and power constraints:
1. **Limited field of view:** A fixed forward ultrasonic sensor cannot compare clearance to either side of an obstacle.
2. **Motor interference and supply dips:** Startup and stall currents can disturb an undersized supply; switching noise can also affect nearby sensor wiring. Use a motor supply and driver rated for the measured motor current, keep wiring sensible, and provide appropriate decoupling.

### Servo-Swept Acoustic Scanning Architecture

The NavguinoRover prototype mounts an **HC-SR04** transducer on a micro-servo. The center command ($115^\\circ$), left/right commands, obstacle distance, and turn duration are calibration values for that build—not universal angles or thresholds.

- **Scan interval:** Leave enough time between pings for the echo and the sensor to settle; rapid pings can overlap echoes and produce false readings. A roughly 60 ms interval is a common starting point for HC-SR04-style modules, then validate for the specific sensor and surroundings.
- **Obstacle threshold:** When a valid distance is below the build's tested threshold, enter an evasion sequence:
  1. Motors cut power (\`RELEASE\`) and briefly engage reverse to arrest forward inertia.
  2. Servo pans to its calibrated left position and measures distance $D_{\\text{left}}$.
  3. Servo pans to its calibrated right position and measures distance $D_{\\text{right}}$.
  4. Decision algorithm compares $D_{\\text{left}}$ vs. $D_{\\text{right}}$:
     - If $D_{\\text{right}} \\ge D_{\\text{left}}$, execute pivot turn right.
     - Else, execute pivot turn left.
  5. Return the servo to the calibrated forward position before resuming motion.

An HC-SR04 reading of \`0\` from common libraries means no valid echo was received; it does not prove the path is clear. Treat missing or implausible measurements as unknown and choose a conservative behavior. The sequential \`delay()\` example below is blocking prototype code, not a non-blocking state machine; production firmware should schedule scan, wait, decision, and turn phases using elapsed-time state transitions.

### C++ State Machine Implementation

\`\`\`cpp
#include <AFMotor.h>
#include <NewPing.h>
#include <Servo.h>

#define TRIGGER_PIN A1
#define ECHO_PIN A2
#define MAX_DISTANCE 200
const int CENTER_SERVO_ANGLE = 115; // Example only; calibrate on the chassis.
const int LEFT_SERVO_ANGLE = 180;
const int RIGHT_SERVO_ANGLE = 0;

NewPing sonar(TRIGGER_PIN, ECHO_PIN, MAX_DISTANCE);
Servo headServo;

AF_DCMotor motor1(1, MOTOR12_1KHZ);
AF_DCMotor motor2(2, MOTOR12_1KHZ);
AF_DCMotor motor3(3, MOTOR34_1KHZ);
AF_DCMotor motor4(4, MOTOR34_1KHZ);

int lookRight() {
  headServo.write(RIGHT_SERVO_ANGLE); // Calibrate for this chassis.
  delay(350); // Settle servo mechanical vibration
  int dist = sonar.ping_cm();
  headServo.write(CENTER_SERVO_ANGLE);
  return dist; // Zero means no valid echo; do not treat it as clear.
}

int lookLeft() {
  headServo.write(LEFT_SERVO_ANGLE); // Calibrate for this chassis.
  delay(350);
  int dist = sonar.ping_cm();
  headServo.write(CENTER_SERVO_ANGLE);
  return dist;
}

// Sketch fragment: motor helpers and calibrated constants depend on the build.
void executeEvasion() {
  stopMotors();
  moveBackward();
  delay(300);
  stopMotors();

  int rightDist = lookRight();
  int leftDist = lookLeft();

  if (rightDist == 0 || leftDist == 0) {
    stopMotors(); // No valid echo: keep the rover stopped and retry safely.
    return;
  }

  if (rightDist >= leftDist) {
    turnRight();
    delay(450); // Calibrated 90-degree pivot
  } else {
    turnLeft();
    delay(450);
  }
  stopMotors();
}
\`\`\`

### Power and Driver Sizing

Avoid using a small rectangular 9 V alkaline battery as the motor supply; it is generally unsuitable for high motor currents. Select supplies and motor drivers from the motor's rated voltage and measured or documented stall current. Check the exact board revision's current limits and wiring requirements:

- **Logic and motor rails:** Use an appropriately regulated logic supply and a motor supply within the motor-driver rating. Follow the shield documentation for jumpers and shared-ground requirements.
- **Driver current:** Some L293D-based boards have relatively low per-channel current limits; verify the datasheet and leave margin for startup and stall current.
- **Noise reduction:** Motor-terminal capacitors and supply decoupling can help suppress brush and switching noise; confirm component ratings and wiring for the actual hardware.
`
  }
];
