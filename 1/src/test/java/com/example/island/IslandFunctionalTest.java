
package com.example.island;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class IslandFunctionalTest {

    @Test
    void fullIslandScenario() {
        Island island = new Island(2, 2);
        island.addLand(0, 0);
        island.addLand(0, 1);
        island.addLand(1, 0);
        island.addLand(1, 1);
        assertEquals(4, island.countLandCells());
    }

    @Test
    void emptyIslandScenario() {
        Island island = new Island(4, 4);
        assertEquals(0, island.countLandCells());
    }
}
