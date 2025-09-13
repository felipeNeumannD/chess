import { BlacksPlayer } from "./BlacksPlayer";
import { Player } from "./Player";
import { WhitesPlayer } from "./WhitesPlayer";

export class PlayerSingleton {
  private static instance: Player | undefined;

  private static blackPlayer = new BlacksPlayer();
  private static whitePlayer = new WhitesPlayer();

  private constructor() {}

  public static getBlackPlayer(): Player {
    return PlayerSingleton.blackPlayer;
  }

  public static getWhitePlayer(): Player {
    return PlayerSingleton.whitePlayer;
  }

  public static getInstance(): Player {
    if (!PlayerSingleton.instance) {
      this.blackPlayer.otherPlayer = this.whitePlayer;
      this.whitePlayer.otherPlayer = this.blackPlayer;

      this.instance = this.whitePlayer;
    }

    return PlayerSingleton.instance!;
  }

  public static changePlayer() {
    this.instance = this.instance?.otherPlayer;
  }
}
