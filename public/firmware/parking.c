/*
 * Project Name : Smart Parking System
 * Author       : Yogesh
 *
 * Description:
 * This project automates vehicle entry and exit
 * using ultrasonic distance measurements,
 * parking availability and servo gate control.
 *
 * The system provides visual and audible
 * indications for parking availability,
 * vehicle detection and gate operation.
 *
 * Components:
 * Arduino Nano, HC-SR04 Ultrasonic Sensor,
 * Servo Motor, RGB LED and Buzzer.
 *
 * Implementation:
 * Standalone C simulation of parking management.
 */

#include <stdio.h>

#define DETECTION_DISTANCE 12
#define OPEN_ANGLE 90
#define CLOSE_ANGLE 0

// Store parking information
typedef struct
{
    int capacity;
    int available;

} Parking;

// Simulate gate operation
void operateGate(void)
{
    printf("Green LED: ON\n");
    printf("Red LED: OFF\n");
    printf("Buzzer: 3 Beeps\n");
    printf("Gate Open: %d degrees\n", OPEN_ANGLE);
}

// Confirm that the vehicle has passed
int confirmPassage(void)
{
    int passed;

    printf("Vehicle passed and gate area clear (0/1): ");

    if (scanf("%d", &passed) != 1)
        return -1;

    if (passed < 0 || passed > 1)
        return -1;

    return passed;
}

// Process vehicle entry or exit
int processVehicle(Parking *parking,
                   int distance,
                   int operation)
{
    if (distance <= 0)
    {
        printf("Invalid Sensor Reading\n");
        return 0;
    }

    if (distance >= DETECTION_DISTANCE)
    {
        printf("No Vehicle Detected\n");
        return 0;
    }

    // Check parking availability
    if (operation == 1 && parking->available == 0)
    {
        printf("Parking Full\n");
        printf("Red LED: ON\n");
        printf("Gate Closed\n");
        return 0;
    }

    // Prevent invalid exit count
    if (operation == 2 &&
        parking->available == parking->capacity)
    {
        printf("Parking Area Empty\n");
        return 0;
    }

    operateGate();

    int passed = confirmPassage();

    if (passed != 1)
    {
        printf("Passage Not Confirmed\n");
        printf("Gate Closure Withheld\n");
        return -1;
    }

    // Update available parking spaces
    if (operation == 1)
    {
        parking->available--;

        printf("Vehicle Entered\n");
    }
    else
    {
        parking->available++;

        printf("Vehicle Exited\n");
    }

    printf("Gate Closed: %d degrees\n", CLOSE_ANGLE);

    return 0;
}

int main(void)
{
    Parking parking;

    int distance;
    int operation;

    printf("Enter total parking capacity: ");

    if (scanf("%d", &parking.capacity) != 1 ||
        parking.capacity <= 0)
        return 1;

    printf("Enter available parking slots: ");

    if (scanf("%d", &parking.available) != 1 ||
        parking.available < 0 ||
        parking.available > parking.capacity)
        return 1;

    while (1)
    {
        printf("\n--- PARKING SYSTEM ---\n");

        printf("Available Slots: %d\n",
               parking.available);

        printf("1 - Vehicle Entry\n");
        printf("2 - Vehicle Exit\n");
        printf("3 - Exit Program\n");

        printf("Enter operation: ");

        if (scanf("%d", &operation) != 1)
            return 1;

        if (operation == 3)
            break;

        if (operation != 1 && operation != 2)
        {
            printf("Invalid Operation\n");
            continue;
        }

        printf("Enter vehicle distance in cm: ");

        if (scanf("%d", &distance) != 1)
            return 1;

        if (processVehicle(&parking,
                           distance,
                           operation) < 0)
        {
            printf("Simulation Paused for Gate Check\n");
            break;
        }
    }

    return 0;
}
