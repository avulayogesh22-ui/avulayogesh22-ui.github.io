/*
 * Project Name : Smart Light Control
 * Author       : Yogesh
 *
 * Description:
 * This project automatically controls lighting
 * based on ambient brightness measured using
 * an LDR sensor.
 *
 * An infrared remote provides manual control.
 * Separate switching thresholds prevent
 * unnecessary flickering during small changes
 * in ambient brightness.
 *
 * Components:
 * Arduino Nano, LDR Sensor, IR Receiver,
 * IR Remote, RGB LED and Buzzer.
 *
 * Implementation:
 * Standalone C simulation of lighting control.
 */

#include <stdio.h>
#include <stdbool.h>

#define DARK_THRESHOLD 40
#define BRIGHT_THRESHOLD 50

// Determine the required lighting state
bool lightControl(int brightness,
                  bool previousState,
                  bool manualMode,
                  bool remoteCommand)
{
    // Manual lighting control
    if (manualMode)
    {
        return remoteCommand;
    }

    // Switch ON during darkness
    if (brightness < DARK_THRESHOLD)
    {
        return true;
    }

    // Switch OFF during bright conditions
    if (brightness > BRIGHT_THRESHOLD)
    {
        return false;
    }

    // Maintain previous state to avoid flickering
    return previousState;
}

// Display RGB LED and buzzer status
void displayLight(bool state,
                  bool previousState,
                  bool manualMode)
{
    if (state)
    {
        printf("Light: ON\n");
        printf("RGB LED: Green\n");
        printf("RGB Value: (0, 255, 0)\n");

        // Beep when automatic lighting activates
        if (!previousState && !manualMode)
        {
            printf("Buzzer: 1 Beep\n");
        }
    }
    else
    {
        printf("Light: OFF\n");
        printf("RGB LED: OFF\n");
        printf("RGB Value: (0, 0, 0)\n");
    }
}

int main(void)
{
    int brightness;
    int manualMode;
    int remoteCommand;
    int readings;

    bool lightState = false;

    printf("Enter number of readings: ");

    if (scanf("%d", &readings) != 1 ||
        readings <= 0)
        return 1;

    for (int i = 0; i < readings; i++)
    {
        printf("\nReading %d\n", i + 1);

        printf("Enter brightness (0-100): ");

        if (scanf("%d", &brightness) != 1)
            return 1;

        printf("Enter mode (0-Auto, 1-Manual): ");

        if (scanf("%d", &manualMode) != 1)
            return 1;

        printf("Enter remote command (0-OFF, 1-ON): ");

        if (scanf("%d", &remoteCommand) != 1)
            return 1;

        // Validate input parameters
        if (brightness < 0 || brightness > 100 ||
            manualMode < 0 || manualMode > 1 ||
            remoteCommand < 0 || remoteCommand > 1)
        {
            printf("Invalid Input\n");
            continue;
        }

        bool previousState = lightState;

        lightState = lightControl(brightness,
                                  previousState,
                                  manualMode,
                                  remoteCommand);

        displayLight(lightState,
                     previousState,
                     manualMode);
    }

    return 0;
}
