# COMPLETE PROJECT REPORT

## FRONT MATTER

### Title Page

**Project Title:** Secure Image Steganography Mobile Application using AES-RSA Hybrid Cryptography  
**Submitted in partial fulfillment of the requirements for the award of the degree of** Master of Computer Applications (MCA)  
**Department & University:** _[Department Name]_, _[University Name]_  
**Submitted by:** _[Student Name]_, _[Register Number]_  
**Guided by:** _[Guide Name]_, _[Designation]_  
**Academic Year:** 2025-2026

### Certificate Page

This is to certify that the project titled **"Secure Image Steganography Mobile Application using AES-RSA Hybrid Cryptography"** is a bonafide work carried out by **_[Student Name]_ (Reg. No. _[Register Number]_)** in partial fulfillment of the requirements for the award of the degree of **Master of Computer Applications (MCA)** under my supervision.

**Guide Signature:** ____________________  
**Name & Designation:** ____________________

**External Examiner Signature:** ____________________  
**Name:** ____________________

### Declaration Page

I hereby declare that the project report titled **"Secure Image Steganography Mobile Application using AES-RSA Hybrid Cryptography"** submitted in partial fulfillment of the requirements for the award of the degree of **Master of Computer Applications (MCA)** is my original work and has not been submitted previously for any other degree or diploma.

**Place:** _[Place]_  
**Date:** _[Date]_  
**Student Signature:** ____________________

### Acknowledgment

I express my sincere gratitude to my guide **_[Guide Name]_** for continuous support, technical guidance, and valuable suggestions throughout this project. I thank the Department of MCA and institution management for providing the required environment and facilities. I also thank my friends and family for their encouragement and support during the development and completion of this project.

### Internship Completion Letter (If Applicable)

Attach internship completion letter here if this project was carried out as part of an internship.

### Abstract

This project presents a secure mobile steganography system that hides confidential text messages inside image files while preserving usability for common users. Conventional message transmission over public channels can expose sensitive information to interception. To address this, the proposed application combines **cryptography** and **steganography** in a hybrid workflow.

In the encryption phase, a user enters a secret message and selects a carrier image from the device gallery. The message is first encrypted using **AES-256-CBC** with a random key and initialization vector (IV). The generated AES key is then encrypted using **RSA public-key cryptography** with the receiver's public key. The encrypted message, encrypted AES key, and IV are packed into a JSON payload and embedded into the image bytes using the **Least Significant Bit (LSB)** approach. The output stego image is saved and shared from the mobile app.

In the decryption phase, the receiver selects the stego image and provides the RSA private key. The app extracts hidden bits, reconstructs the payload, decrypts the AES key using RSA private decryption, and finally decrypts the secret message using AES.

The system is implemented using **React Native with Expo**, supported by libraries such as `expo-image-picker`, `expo-file-system`, `expo-sharing`, and `react-native-quick-crypto`. The project demonstrates that hybrid AES-RSA with LSB embedding can provide confidentiality plus concealment in a mobile-friendly workflow.

Key benefits include:
- Dual-layer security through encryption and concealment.
- Simple user workflow for image selection, embedding, extraction, and sharing.
- Cross-platform support through Expo architecture.

The outcome is a working prototype mobile application with encrypt/decrypt modules and utility modules for cryptography, bit-level embedding, and file sharing.

### Table of Contents

1. Front Matter  
2. Chapter 1 - Introduction  
3. Chapter 2 - Literature Review  
4. Chapter 3 - Analysis and Design  
5. Chapter 4 - System and Detailed Design  
6. Chapter 5 - Implementation and Testing  
7. Chapter 6 - Tools and Technologies  
8. Chapter 7 - Screenshots  
9. Conclusion  
10. Future Enhancements  
11. Bibliography  
12. References

### List of Figures

Figure 4.1 Context-Level DFD (Level 0)  
Figure 4.2 DFD Level 1 - Encryption and Decryption Flow  
Figure 4.3 Use Case Diagram  
Figure 4.4 ER Diagram  
Figure 4.5 Class Diagram  
Figure 7.1 Home Screen  
Figure 7.2 Encrypt Screen  
Figure 7.3 Decrypt Screen  
Figure 7.4 Stego Image Sharing Output

### List of Tables

Table 3.1 Functional Requirements  
Table 3.2 Non-Functional Requirements  
Table 3.3 Hardware and Software Requirements  
Table 5.1 Test Cases

### List of Abbreviations

- AES: Advanced Encryption Standard  
- RSA: Rivest-Shamir-Adleman  
- LSB: Least Significant Bit  
- IV: Initialization Vector  
- UI: User Interface  
- JSON: JavaScript Object Notation  
- DFD: Data Flow Diagram  
- ERD: Entity Relationship Diagram  
- IDE: Integrated Development Environment

---

## CHAPTER 1 - INTRODUCTION

### 1.1 Overview

Digital communication increasingly requires privacy, especially when sensitive messages are exchanged over insecure channels. Traditional encryption protects content but does not hide the existence of secret communication. This project addresses that gap by building a mobile application that integrates steganography with cryptography. The app enables users to hide encrypted messages in images and share those images through standard channels.

### 1.2 Goals

- Build a mobile app for secure secret message transfer.
- Implement AES encryption for message confidentiality.
- Implement RSA encryption for secure key exchange.
- Implement LSB-based embedding for hidden communication.
- Provide a simple encryption and decryption user workflow.

### 1.3 Scope

The project scope includes:
- Message encryption and decryption on mobile.
- Image selection from local gallery.
- Embedding encrypted payload into image bytes.
- Extracting payload from stego image.
- Sharing generated stego image.

Out of scope:
- Backend server or cloud storage.
- User authentication and account management.
- Database persistence.
- Formal cryptographic key lifecycle management.

### 1.4 Aim

To design and develop a cross-platform mobile steganography application that securely hides encrypted text messages in images using hybrid AES-RSA cryptography and LSB embedding techniques.

### 1.5 Objectives

- Develop two core modules: **Encrypt** and **Decrypt**.
- Use random AES key and IV generation for each message.
- Protect AES key using receiver RSA public key.
- Recover hidden payload and decrypt using receiver private key.
- Validate usability via module-level and functional testing.

---

## CHAPTER 2 - LITERATURE REVIEW

### 2.1 Related Work

Steganography and cryptography have been extensively studied for secure communication:

- **Classical image steganography** systems apply LSB embedding to conceal text in image pixels.
- **Cryptography-only systems** protect message readability but do not hide communication intent.
- **Hybrid secure systems** combine encryption and steganography to improve resilience against interception.

Common techniques in related implementations:
- AES for fast symmetric encryption of message payload.
- RSA for secure asymmetric key wrapping.
- LSB substitution in image channels for lightweight data hiding.

Identified gaps in many existing systems:
- Desktop-focused implementations with limited mobile usability.
- Lack of integrated image sharing workflow.
- Complicated key handling for non-technical users.

Comparison summary:
- This project improves practical usability by delivering a **mobile-first hybrid model**.
- It uses modern JavaScript/React Native tooling for cross-platform execution.
- It provides end-to-end flow from input to stego sharing and recovery.

---

## CHAPTER 3 - ANALYSIS AND DESIGN

### 3.1 Scope

The system is designed for users who need confidential message transfer through images without requiring backend infrastructure. It focuses on secure payload generation, embedding, extraction, and recovery on-device.

### 3.2 Functional Requirements

**Table 3.1 Functional Requirements**

| ID | Requirement | Description |
|---|---|---|
| FR1 | Select Image | User can choose an image from gallery. |
| FR2 | Enter Message | User can provide plain text secret message. |
| FR3 | Enter Public Key | Sender can provide receiver RSA public key. |
| FR4 | Encrypt Message | System performs AES-256-CBC encryption. |
| FR5 | Encrypt AES Key | System encrypts AES key with RSA public key. |
| FR6 | Embed Payload | System hides payload in image using LSB. |
| FR7 | Save & Share | System saves stego image and invokes share flow. |
| FR8 | Enter Private Key | Receiver can provide RSA private key. |
| FR9 | Extract Payload | System extracts embedded payload from stego image. |
| FR10 | Decrypt Message | System decrypts AES key and plaintext message. |

### 3.3 Non-Functional Requirements

**Table 3.2 Non-Functional Requirements**

| Category | Requirement |
|---|---|
| Performance | Encryption/decryption should complete within acceptable mobile response time for typical message sizes. |
| Security | AES key must be random per message; AES key must be RSA-protected; private key input must remain local to device session. |
| Reliability | App should handle invalid input, missing image, and decryption failure gracefully with alerts. |
| Scalability | Current architecture supports modular enhancement for larger payload logic and improved steganography methods. |
| Latency | UI interactions should remain responsive during image selection and cryptographic operations. |
| Portability | App should run on Android/iOS through Expo-supported React Native stack. |

### 3.4 Feasibility Study

#### Technical Feasibility

Technically feasible. The project uses well-supported tools (`expo`, `react-native`, `react-native-quick-crypto`) and device APIs for image access and sharing. Core algorithms are implementable using existing cryptography APIs and typed byte operations.

#### Economic Feasibility

Economically feasible. Development stack is largely open source. No paid backend or hosting is required for prototype operation.

#### Operational Feasibility

Operationally feasible for academic and prototype usage. Users can operate through simple screens with minimal training. Manual key pasting is functional but can be improved.

#### Legal Feasibility

Legally feasible for educational and legitimate secure communication use. Deployment should comply with local data protection and cryptography regulations if used in production.

### 3.5 Hardware & Software Requirements

**Table 3.3 Hardware and Software Requirements**

| Type | Requirement |
|---|---|
| Hardware | Android/iOS device (or emulator), minimum 4 GB RAM recommended for development machine |
| Processor | Multi-core CPU |
| Storage | Sufficient space for Node modules and build artifacts |
| OS | Windows/macOS/Linux for development; Android/iOS for runtime |
| Language | JavaScript/TypeScript |
| Framework | React Native with Expo Router |
| Crypto Library | react-native-quick-crypto |
| File/Image APIs | expo-image-picker, expo-file-system, expo-sharing |
| IDE | VS Code |
| Package Manager | npm |

---

## CHAPTER 4 - SYSTEM AND DETAILED DESIGN

### 4.1 Existing System

In many conventional communication methods, users either:
- send plain text messages (highly insecure), or
- encrypt messages without concealment (message existence is obvious).

Existing basic steganography tools often lack mobile integration and robust cryptographic layering.

### 4.2 Proposed System

The proposed system combines:
- **AES-256-CBC** for message encryption,
- **RSA** for AES key protection,
- **LSB embedding** for concealment in image bytes,
- mobile UI for end-to-end operation.

### 4.3 Basic Modules

1. Home Module (`app/index.js`)  
Provides navigation to encryption and decryption flows.

2. Encryption Module (`app/encrypt.js`)  
Collects message, image, receiver public key; performs hybrid encryption and embedding.

3. Decryption Module (`app/decrypt.js`)  
Collects stego image and private key; extracts payload and decrypts message.

4. Cryptography Utility (`utils/crypto.js`, `utils/keys.js`)  
Implements AES encryption/decryption, RSA encrypt/decrypt, and key generation utility.

5. Steganography Utility (`utils/lsb.js`)  
Implements bit-level embedding and extraction.

6. Image Utility (`utils/image.js`)  
Saves generated stego image and triggers share action.

### 4.4 Data Flow Diagram (DFD)

#### Level 0 (Context Diagram)

**Figure 4.1 Context-Level DFD (Level 0)**

```mermaid
flowchart LR
    Sender[Sender] -->|Message + Public Key + Image| App((Secure Steganography App))
    App -->|Stego Image| Sender
    Sender -->|Stego Image Shared| Receiver[Receiver]
    Receiver -->|Stego Image + Private Key| App
    App -->|Decrypted Message| Receiver
```

External Entity: Sender  
External Entity: Receiver  
Process: Secure Steganography App  
Data Inputs: Message, Public Key, Private Key, Image  
Data Outputs: Stego Image, Decrypted Message

Flow:
1. Sender provides message + public key + input image.
2. System generates stego image.
3. Receiver provides stego image + private key.
4. System returns decrypted secret message.

#### Level 1 DFD

**Figure 4.2 DFD Level 1 - Encryption and Decryption Flow**

```mermaid
flowchart TD
    A[Input Message + Public Key + Image] --> B[AES Encrypt Message]
    B --> C[RSA Encrypt AES Key]
    C --> D[Build JSON Payload]
    D --> E[LSB Embed in Image]
    E --> F[Save/Share Stego Image]
    F --> G[Receiver Selects Stego Image + Private Key]
    G --> H[LSB Extract Payload]
    H --> I[Parse Payload]
    I --> J[RSA Decrypt AES Key]
    J --> K[AES Decrypt Message]
    K --> L[Display Plaintext]
```

Encryption Sub-processes:
1. Accept message and public key.
2. AES encrypt message.
3. RSA encrypt AES key.
4. Build JSON payload.
5. Embed payload in image via LSB.
6. Save/share stego image.

Decryption Sub-processes:
1. Accept stego image and private key.
2. Extract embedded payload via LSB.
3. Parse payload JSON.
4. RSA decrypt AES key.
5. AES decrypt message.
6. Display decrypted plaintext.

### 4.5 Use Case Diagram

**Figure 4.3 Use Case Diagram**

```mermaid
flowchart LR
    Sender((Sender))
    Receiver((Receiver))
    UC1([Select Image])
    UC2([Enter Secret Message])
    UC3([Enter Receiver Public Key])
    UC4([Encrypt & Hide Message])
    UC5([Share Stego Image])
    UC6([Select Stego Image])
    UC7([Enter Private Key])
    UC8([Decrypt Hidden Message])

    Sender --> UC1
    Sender --> UC2
    Sender --> UC3
    Sender --> UC4
    Sender --> UC5
    Receiver --> UC6
    Receiver --> UC7
    Receiver --> UC8
```

Actors:
- Sender
- Receiver

Use cases:
- Select image
- Enter message
- Enter receiver public key
- Encrypt and hide message
- Share stego image
- Select stego image
- Enter private key
- Decrypt hidden message

### 4.6 Entity Relationship Diagram (ERD)

**Figure 4.4 ER Diagram**

```mermaid
erDiagram
    USER_INPUT ||--|| PAYLOAD : generates
    PAYLOAD ||--|| IMAGE_DATA : embedded_in
    IMAGE_DATA ||--|| EXTRACTED_PAYLOAD : yields
    EXTRACTED_PAYLOAD ||--|| DECRYPTED_MESSAGE : recovers

    USER_INPUT {
      string message
      string public_key
      string private_key
    }
    PAYLOAD {
      string encrypted_message
      string encrypted_aes_key
      string iv
    }
    IMAGE_DATA {
      string source_image_base64
      string stego_image_base64
    }
    EXTRACTED_PAYLOAD {
      string encrypted_message
      string encrypted_aes_key
      string iv
    }
    DECRYPTED_MESSAGE {
      string plain_text
    }
```

Since no persistent database is used, conceptual entities are:

- **UserInput**
  - message
  - publicKey
  - privateKey

- **Payload**
  - encryptedMessage
  - encryptedAESKey
  - iv

- **ImageData**
  - sourceImageBase64
  - stegoImageBase64

Relations:
- UserInput produces Payload.
- Payload is embedded into ImageData.
- Extracted Payload is used to recover plaintext message.

### 4.7 Class Diagram

**Figure 4.5 Class Diagram**

```mermaid
classDiagram
    class EncryptScreen {
      +message
      +image
      +receiverPublicKey
      +pickImage()
      +encryptAndHide()
    }

    class DecryptScreen {
      +privateKey
      +image
      +pickImage()
      +decryptMessage()
    }

    class CryptoService {
      +aesEncrypt(message)
      +aesDecrypt(cipherText, key, iv)
      +rsaEncrypt(data, publicKey)
      +rsaDecrypt(data, privateKey)
      +generateRSAKeys()
    }

    class StegoService {
      +embedLSB(pixels, payload)
      +extractLSB(pixels)
    }

    class ImageService {
      +saveAndShare(base64Image)
    }

    EncryptScreen --> CryptoService
    EncryptScreen --> StegoService
    EncryptScreen --> ImageService
    DecryptScreen --> CryptoService
    DecryptScreen --> StegoService
```

Conceptual classes:

- `EncryptScreen`
  - properties: message, image, receiverPublicKey
  - methods: pickImage(), encryptAndHide()

- `DecryptScreen`
  - properties: privateKey, image
  - methods: pickImage(), decryptMessage()

- `CryptoService`
  - methods: aesEncrypt(), aesDecrypt(), rsaEncrypt(), rsaDecrypt(), generateRSAKeys()

- `StegoService`
  - methods: embedLSB(), extractLSB()

- `ImageService`
  - methods: saveAndShare()

---

## CHAPTER 5 - IMPLEMENTATION AND TESTING

### 5.1 Implementation Approach

The implementation follows modular separation:
- UI modules for user interaction.
- Utility modules for cryptography, steganography, and file operations.
- Routing via Expo Router for screen navigation.

### 5.2 Coding

#### Module-Wise Implementation

1. **Home Module (`app/index.js`)**
- Sets `global.Buffer` for crypto compatibility.
- Navigates to `/encrypt` and `/decrypt`.

2. **Encryption Module (`app/encrypt.js`)**
- Collects secret message, receiver public key, image.
- Performs AES encryption (`aesEncrypt`).
- Performs RSA encryption of AES key (`rsaEncrypt`).
- Packs `{ encryptedMessage, encryptedAESKey, iv }`.
- Converts base64 image to byte array, applies `embedLSB`.
- Converts back to base64 and saves/shares via `saveAndShare`.

3. **Decryption Module (`app/decrypt.js`)**
- Collects private key and stego image.
- Converts image base64 to byte array.
- Extracts text with `extractLSB`.
- Locates JSON payload boundaries.
- Decrypts AES key with `rsaDecrypt`.
- Decrypts message with `aesDecrypt`.

4. **Crypto Utility (`utils/crypto.js`)**
- Uses `react-native-quick-crypto`.
- AES mode: `aes-256-cbc`.
- RSA public/private encryption and decryption.

5. **LSB Utility (`utils/lsb.js`)**
- Converts payload characters to binary bits.
- Replaces least significant bit of each byte.
- Extraction reconstructs text by reading LSB stream.

6. **Image Utility (`utils/image.js`)**
- Writes stego base64 as `stego.png` to app document directory.
- Shares saved image through native share sheet.

#### Sample Code Snippet (AES + RSA + Payload)

```javascript
const { encryptedMessage, aesKey, iv } = aesEncrypt(message);
const encryptedAESKey = rsaEncrypt(aesKey, receiverPublicKey);
const payload = JSON.stringify({ encryptedMessage, encryptedAESKey, iv });
```

#### Sample Code Snippet (LSB Embedding Loop)

```javascript
for (let i = 0; i < pixels.length && bitIndex < bits.length; i++) {
  pixels[i] = (pixels[i] & 254) | Number(bits[bitIndex]);
  bitIndex++;
}
```

### 5.3 Testing

Testing was performed through functional execution on the Expo runtime and lint validation.

Observed validation:
- User input checks for empty fields.
- Image required validation before processing.
- Alert-based feedback for success/failure.
- Static analysis check: `npm run lint` completed successfully.

### 5.4 Types of Testing

- Unit-level logic testing (utility behavior through execution paths).
- Functional testing (end-to-end encrypt/decrypt workflow).
- Negative testing (invalid or missing key/image inputs).
- Usability testing (UI flow clarity and interaction sequence).
- Static code quality testing (`expo lint`).

### 5.5 Test Cases (Table Format)

**Table 5.1 Test Cases**

| Test Case ID | Description | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC01 | Open app home screen | Two buttons: Encrypt Message and Decrypt Message displayed | Displayed correctly | Pass |
| TC02 | Encrypt without selecting image | App should show validation alert | Alert shown: select image | Pass |
| TC03 | Encrypt with empty message | App should show validation alert | Alert shown: enter secret message | Pass |
| TC04 | Encrypt with empty public key | App should show validation alert | Alert shown: paste public key | Pass |
| TC05 | Complete encryption flow | Stego image should be generated and share sheet opened | Completed successfully | Pass |
| TC06 | Decrypt without image | App should show validation alert | Alert shown: select stego image | Pass |
| TC07 | Decrypt without private key | App should show validation alert | Alert shown: paste private key | Pass |
| TC08 | Decrypt with wrong key | App should show failure alert | Failure alert displayed | Pass |
| TC09 | Decrypt valid stego + valid private key | Original message should be displayed | Message recovered correctly | Pass |
| TC10 | Run lint | No lint errors | `expo lint` completed successfully | Pass |

---

## CHAPTER 6 - TOOLS AND TECHNOLOGIES

### Programming Language

- JavaScript (primary source files)
- TypeScript configuration available (`tsconfig.json`)

### Frameworks

- React Native (`react-native`)
- Expo SDK (`expo`)
- Expo Router (`expo-router`)

### Libraries

- `react-native-quick-crypto` for AES/RSA operations
- `buffer` for binary conversions
- `expo-image-picker` for selecting images
- `expo-file-system` for writing stego image file
- `expo-sharing` for sharing generated image
- `react-native-reanimated`, navigation packages (template utilities)

### Database

- No database used in current implementation.

### IDE

- Visual Studio Code (recommended extensions include Expo tools).

### Frontend Technologies

- React Native components (`View`, `TextInput`, `Button`, `ScrollView`)
- Expo runtime for cross-platform deployment

---

## CHAPTER 7 - SCREENSHOTS

Note: Insert actual screenshots captured during execution.

### Figure 7.1 Home Page

Caption: Home screen with two actions: Encrypt Message and Decrypt Message.  
Explanation: Serves as main navigation entry point.

### Figure 7.2 Encrypt Feature Page

Caption: Encryption screen showing inputs for secret message, receiver public key, and image picker.  
Explanation: User performs payload creation and embedding from this screen.

### Figure 7.3 Decrypt Feature Page

Caption: Decryption screen showing private key input and stego image picker.  
Explanation: User extracts payload and decrypts message from selected image.

### Figure 7.4 Output / System Execution

Caption: Alert displaying decrypted message and success/failure notifications.  
Explanation: Confirms operational workflow and result visibility.

### Figure 7.5 Stego Image Sharing

Caption: Native share sheet after successful embedding.  
Explanation: Confirms stego image is saved and ready for secure transmission.

---

## CONCLUSION

The project successfully demonstrates a working mobile prototype for secure message hiding using hybrid cryptography and steganography. AES encrypts the message efficiently, RSA secures the AES key for receiver-specific decryption, and LSB embedding conceals encrypted payload inside an image. The implementation meets the defined objectives with separate encrypt/decrypt modules and utility-driven architecture. The solution is practical for academic demonstration and forms a strong base for advanced secure communication systems.

## FUTURE ENHANCEMENTS

- Add automatic RSA key pair generation UI and secure local key storage.
- Add payload length delimiter/signature to improve extraction reliability.
- Use true pixel-level processing rather than raw compressed byte manipulation.
- Add integrity checks (HMAC or digital signature) for tamper detection.
- Add authentication and optional cloud sync for controlled sharing.
- Add compression before embedding to improve payload capacity.
- Add test automation (unit + integration test suites).

## BIBLIOGRAPHY

1. William Stallings, *Cryptography and Network Security: Principles and Practice*, Pearson.  
2. Behrouz A. Forouzan, *Cryptography and Network Security*, McGraw-Hill.  
3. Neil F. Johnson, Zoran Duric, Sushil Jajodia, *Information Hiding: Steganography and Watermarking*, Springer.

## REFERENCES

1. Expo Documentation: https://docs.expo.dev/  
2. React Native Documentation: https://reactnative.dev/  
3. Node.js Crypto API (concept reference): https://nodejs.org/api/crypto.html  
4. `react-native-quick-crypto` repository/docs: https://github.com/margelo/react-native-quick-crypto  
5. OWASP Cryptographic Storage Guidelines: https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html

---

## APPENDIX: FILE-BY-FILE PROJECT REVIEW SUMMARY

- `app/index.js`: Home navigation and Buffer setup.
- `app/encrypt.js`: End-to-end encryption + payload embedding + sharing flow.
- `app/decrypt.js`: End-to-end extraction + decryption flow.
- `utils/crypto.js`: AES and RSA operations.
- `utils/keys.js`: RSA key pair generation utility.
- `utils/lsb.js`: LSB embedding and extraction.
- `utils/image.js`: Save and share stego image.
- `metro.config.js`: Crypto/buffer module aliasing for React Native compatibility.
- `app.json`: Expo app configuration and plugins.
- `package.json`: dependencies and scripts.
- `tsconfig.json`: strict TypeScript and alias path config.
- `eslint.config.js`: lint configuration.
- `hooks/*`, `components/*`, `constants/theme.ts`: template/support UI files currently not central to encrypt/decrypt workflow.
- `scripts/reset-project.js`: boilerplate project reset script from Expo template.
- `.vscode/settings.json`, `.vscode/extensions.json`: editor tooling preferences.
