/*
 * Project Name : Automatic Aquarium Monitoring
 * Author       : Yogesh
 *
 * Description:
 * This project monitors aquarium environmental
 * conditions using sensor readings.
 *
 * The controller compares measured values
 * with configured operating limits and
 * identifies abnormal conditions or sensor
 * failures.
 *
 * Components:
 * Microcontroller, Environmental Sensors,
 * Display and Alert System.
 *
 * Implementation:
 * Standalone C simulation of sensor monitoring.
 */

#include <stdio.h>
#include <math.h>

// Define different monitoring conditions
typedef enum
{
    NORMAL,
    LOW,
    HIGH,
    FAULT

} Status;

// Store sensor information
typedef struct
{
    float value;
    float minimum;
    float maximum;
    int valid;

} Sensor;

// Evaluate sensor readings
Status monitorSensor(const Sensor *sensor)
{
    // Validate sensor data
    if (sensor == NULL ||
        sensor->valid != 1 ||
        !isfinite(sensor->value) ||
        !isfinite(sensor->minimum) ||
        !isfinite(sensor->maximum) ||
        sensor->minimum >= sensor->maximum)
    {
        return FAULT;
    }

    // Detect low reading
    if (sensor->value < sensor->minimum)
    {
        return LOW;
    }

    // Detect high reading
    if (sensor->value > sensor->maximum)
    {
        return HIGH;
    }

    return NORMAL;
}

// Display monitoring status
void displayStatus(Status status)
{
    switch (status)
    {
        case NORMAL:

            printf("Condition: NORMAL\n");
            printf("Alert: OFF\n");
            break;

        case LOW:

            printf("Condition: LOW\n");
            printf("Below Minimum Limit\n");
            printf("Alert: ON\n");
            break;

        case HIGH:

            printf("Condition: HIGH\n");
            printf("Above Maximum Limit\n");
            printf("Alert: ON\n");
            break;

        case FAULT:

            printf("Sensor or Configuration Fault\n");
            printf("Check Sensor and Limits\n");
            printf("Alert: ON\n");
            break;
    }
}

int main(void)
{
    Sensor sensor;
    Status result;
    int readings;

    printf("Enter number of readings: ");

    if (scanf("%d", &readings) != 1 ||
        readings <= 0)
        return 1;

    printf("Enter minimum limit: ");

    if (scanf("%f", &sensor.minimum) != 1)
        return 1;

    printf("Enter maximum limit: ");

    if (scanf("%f", &sensor.maximum) != 1)
        return 1;

    for (int i = 0; i < readings; i++)
    {
        printf("\nReading %d\n", i + 1);

        printf("Enter sensor status (0/1): ");

        if (scanf("%d", &sensor.valid) != 1)
            return 1;

        printf("Enter sensor value: ");

        if (scanf("%f", &sensor.value) != 1)
            return 1;

        result = monitorSensor(&sensor);

        displayStatus(result);
    }

    return 0;
}
