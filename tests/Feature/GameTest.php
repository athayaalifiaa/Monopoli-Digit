<?php

namespace Tests\Feature;

use Tests\TestCase;

class GameTest extends TestCase
{
    public function test_game_page_loads_with_board_config(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('Monopoli Digit');
        $this->assertCount(26, config('monopoli.board'));
        $this->assertCount(15, config('monopoli.cities'));
    }
}
