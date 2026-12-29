/*
 * Project Name : Smart Solar Tracking System
 * Author       : Yogesh
 *
 * Description:
 * This project automatically adjusts the position
 * of a solar panel according to light intensity.
 *
 * Two LDR sensors measure light intensity from
 * different directions. The controller compares
 * both readings and adjusts the servo position
 * towards the brighter direction.
 *
 * Components:
 * Arduino, Two LDR Sensors, Servo Motor
 * and Solar Panel.
 *
 * Implementation:
 * Standalone C simulation of solar tracking.
 */

#include <stdio.h>

#define MAX_ANGLE 180
#define MIN_ANGLE 0
#define THRESHOLD 40
#define MAX_ADC 1023

// Calculate servo position
int solarTracking(int east, int west, int angle)
{
    int difference = east - west;

    // Rotate towards east
    if (difference > THRESHOLD &&
        angle < MAX_ANGLE)
    {
        angle++;

        printf("Rotating Towards East\n");
    }

    // Rotate towards west
    else if (difference < -THRESHOLD &&
             angle > MIN_ANGLE)
    {
        angle--;

        printf("Rotating Towards West\n");
    }

    // Maintain the current position
    else
    {
        printf("Maintaining Current Position\n");
    }

    return angle;
}

int main(void)
{
    int eastLDR;
    int westLDR;
    int angle = 90;
    int readings;

    printf("Enter number of readings: ");

    if (scanf("%d", &readings) != 1 ||
        readings <= 0)
    {
        printf("Invalid Reading Count\n");
        return 1;
    }

    for (int i = 0; i < readings; i++)
    {
        printf("\nReading %d\n", i + 1);

        printf("Enter East LDR value: ");

        if (scanf("%d", &eastLDR) != 1)
            return 1;

        printf("Enter West LDR value: ");

        if (scanf("%d", &westLDR) != 1)
            return 1;

        // Validate ADC readings
        if (eastLDR < 0 || eastLDR > MAX_ADC ||
            westLDR < 0 || westLDR > MAX_ADC)
        {
            printf("Invalid Sensor Reading\n");
            continue;
        }

        angle = solarTracking(eastLDR,
                              westLDR,
                              angle);

        printf("Servo Angle: %d degrees\n", angle);
    }

    return 0;
}
