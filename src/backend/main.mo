import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type Score = {
    playerName : Text;
    gems : Nat;
  };

  module Score {
    public func compare(score1 : Score, score2 : Score) : Order.Order {
      switch (Nat.compare(score2.gems, score1.gems)) {
        case (#equal) { Text.compare(score1.playerName, score2.playerName) };
	      case (order) { order };
      };
    };
  };

  let scores = Map.empty<Principal, Score>();

  public shared ({ caller }) func submitScore(playerName : Text, gems : Nat) : async () {
    switch (scores.get(caller)) {
      case (null) { scores.add(caller, { playerName; gems }) };
      case (?existingScore) {
        if (gems > existingScore.gems) {
          scores.add(caller, { playerName; gems });
        } else {
          Runtime.trap("Score already exists and is not lower than existing score");
        };
      };
    };
  };

  public query ({ caller }) func hasSubmittedScore() : async Bool {
    scores.containsKey(caller);
  };

  public query func getLeaderboard() : async [Score] {
    scores.values().toArray().sort().sliceToArray(0, if (scores.size() >= 10) { 10 } else { scores.size() });
  };
};
