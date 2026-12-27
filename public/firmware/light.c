// Educational reference logic. Adapt inputs and outputs to your board.
#include <stdint.h>
#include <stdbool.h>

// Hysteresis prevents flicker around the switching point.
bool lighting(uint8_t brightness, bool previous,
              bool manual, bool requested) {
    if (manual) return requested;
    if (brightness < 40) return true;
    if (brightness > 50) return false;
    return previous;
}

#ifdef TEST
#include <assert.h>
int main(void) {
    assert(lighting(20,0,0,0) && lighting(45,1,0,0) && !lighting(70,1,0,0) && !lighting(20,1,1,0));
    return 0;
}
#endif
