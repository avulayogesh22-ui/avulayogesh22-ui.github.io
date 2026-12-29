/*
 * Project Name : Smart Home Automation
 * Author       : Yogesh
 *
 * Description:
 * This project automates lighting, fan operation
 * and door movement using sensors and infrared
 * remote commands.
 *
 * The system monitors ambient light, object
 * distance and motion to control appliances.
 *
 * Components:
 * Arduino Nano, LDR Sensor, IR Sensor,
 * Ultrasonic Sensor, IR Remote, DC Motor,
 * Servo Motor, RGB LED and Buzzer.
 *
 * Implementation:
 * Standalone C simulation of home automation.
 */

#include <stdio.h>

#define LIGHT_THRESHOLD 350
#define DOOR_DISTANCE 10

// Store appliance operating states
typedef struct
{
    int light;
    int fan;
    int door;
    int buzzer;

} Home;

// Process sensor values and remote commands
Home homeAutomation(int ldr, int distance,
                    int infrared, int remote)
{
    Home system = {0};

    // Automatic lighting control
    if (ldr <= LIGHT_THRESHOLD)
    {
        system.light = 1;
    }

    // Automatic or remote door control
    if ((distance > 0 && distance <= DOOR_DISTANCE)
        || remote == 1)
    {
        system.door = 1;
        system.buzzer = 1;
    }

    // Automatic or remote fan control
    if (infrared == 1 || remote == 2)
    {
        system.fan = 1;
    }

    // Manual lighting commands
    if (remote == 3)
    {
        system.light = 1;
    }
    else if (remote == 4)
    {
        system.light = 0;
    }

    return system;
}

// Display appliance status
void displayStatus(Home system)
{
    printf("\n--- HOME STATUS ---\n");

    printf("Light: %s\n",
           system.light ? "ON" : "OFF");

    printf("Fan: %s\n",
           system.fan ? "ON" : "OFF");

    printf("Door: %s\n",
           system.door ? "OPEN" : "CLOSED");

    printf("Servo Angle: %d degrees\n",
           system.door ? 90 : 0);

    printf("Buzzer: %s\n",
           system.buzzer ? "Beep" : "OFF");
}

int main(void)
{
    int ldr;
    int distance;
    int infrared;
    int remote;

    Home result;

    printf("Enter LDR value (0-1023): ");

    if (scanf("%d", &ldr) != 1)
        return 1;

    printf("Enter distance in cm: ");

    if (scanf("%d", &distance) != 1)
        return 1;

    printf("Enter IR sensor value (0/1): ");

    if (scanf("%d", &infrared) != 1)
        return 1;

    printf("\nRemote Commands\n");
    printf("0 - Automatic Mode\n");
    printf("1 - Open Door\n");
    printf("2 - Fan ON\n");
    printf("3 - Light ON\n");
    printf("4 - Light OFF\n");

    printf("Enter command: ");

    if (scanf("%d", &remote) != 1)
        return 1;

    if (ldr < 0 || ldr > 1023 ||
        distance < 0 ||
        infrared < 0 || infrared > 1 ||
        remote < 0 || remote > 4)
    {
        printf("Invalid Input\n");
        return 1;
    }

    result = homeAutomation(ldr, distance,
                            infrared, remote);

    displayStatus(result);

    return 0;
}
