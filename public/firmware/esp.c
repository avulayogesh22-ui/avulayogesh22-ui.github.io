/*
 * Project Name : ESP8266 Connected Home
 * Author       : Yogesh
 *
 * Description:
 * This project demonstrates wireless appliance
 * control using an ESP8266 microcontroller,
 * Blynk cloud commands and voice commands
 * received through the Web Speech API.
 *
 * The controller checks connectivity,
 * authorization and command validity before
 * controlling connected appliances.
 *
 * Components:
 * ESP8266, Wi-Fi, Relay Module,
 * Blynk and Web Speech API.
 *
 * Implementation:
 * Standalone C simulation of network commands
 * and relay control.
 */

#include <stdio.h>
#include <stdbool.h>
#include <string.h>

#define COMMAND_TIMEOUT 5000

// Validate a simulated network command
bool validateCommand(int wifi,
                     int authorized,
                     int commandAge)
{
    if (!wifi)
    {
        printf("Wi-Fi Disconnected\n");
        return false;
    }

    if (!authorized)
    {
        printf("Unauthorized Command\n");
        return false;
    }

    if (commandAge < 0 ||
        commandAge >= COMMAND_TIMEOUT)
    {
        printf("Invalid or Expired Command\n");
        return false;
    }

    return true;
}

// Control the selected appliance
void controlAppliance(int device, bool state)
{
    const char *devices[] =
    {
        "Light",
        "Fan",
        "Relay"
    };

    printf("Appliance: %s\n", devices[device - 1]);

    printf("Status: %s\n", state ? "ON" : "OFF");
}

int main(void)
{
    int wifi;
    int authorized;
    int commandAge;
    int source;
    int device;

    char command[20];

    bool state;

    printf("Enter Wi-Fi status (0/1): ");

    if (scanf("%d", &wifi) != 1)
        return 1;

    printf("Enter authorization status (0/1): ");

    if (scanf("%d", &authorized) != 1)
        return 1;

    printf("Enter source (1-Blynk, 2-Voice): ");

    if (scanf("%d", &source) != 1)
        return 1;

    printf("Select appliance\n");
    printf("1 - Light\n");
    printf("2 - Fan\n");
    printf("3 - Relay\n");

    if (scanf("%d", &device) != 1)
        return 1;

    printf("Enter command (ON/OFF): ");

    if (scanf("%19s", command) != 1)
        return 1;

    printf("Enter command age in milliseconds: ");

    if (scanf("%d", &commandAge) != 1)
        return 1;

    // Validate command parameters
    if (wifi < 0 || wifi > 1 ||
        authorized < 0 || authorized > 1 ||
        source < 1 || source > 2 ||
        device < 1 || device > 3)
    {
        printf("Invalid Input\n");
        return 1;
    }

    // Convert received command into Boolean state
    if (strcmp(command, "ON") == 0)
    {
        state = true;
    }
    else if (strcmp(command, "OFF") == 0)
    {
        state = false;
    }
    else
    {
        printf("Unknown Command\n");
        return 1;
    }

    printf("Command Source: %s\n",
           source == 1 ? "Blynk" : "Voice Assistant");

    if (validateCommand(wifi, authorized, commandAge))
    {
        controlAppliance(device, state);
    }
    else
    {
        printf("Command Rejected\n");
        printf("Relay Output: OFF\n");
    }

    return 0;
}
