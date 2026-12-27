// Educational reference logic. Adapt inputs and outputs to your board.
#include <stdint.h>
#include <stdbool.h>

// Receive only prevalidated commands from the network layer.
bool relay(bool online, bool authorized, uint32_t age_ms,
           bool requested) {
    return online && authorized && age_ms < 5000 && requested;
}

#ifdef TEST
#include <assert.h>
int main(void) {
    assert(relay(1,1,20,1) && !relay(1,0,20,1) && !relay(1,1,5000,1));
    return 0;
}
#endif
