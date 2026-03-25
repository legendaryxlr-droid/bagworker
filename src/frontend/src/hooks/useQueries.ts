import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export interface LeaderboardEntry {
  playerName: string;
  gems: bigint;
}

const FALLBACK_LEADERBOARD: LeaderboardEntry[] = [
  { playerName: "Bagworker1", gems: BigInt(120) },
  { playerName: "Bagworker2", gems: BigInt(95) },
  { playerName: "Bagworker3", gems: BigInt(70) },
];

export function useGetLeaderboard() {
  const { actor, isFetching } = useActor();
  return useQuery<LeaderboardEntry[]>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      if (!actor) return FALLBACK_LEADERBOARD;
      try {
        const scores = await actor.getLeaderboard();
        return scores.map((s) => ({ playerName: s.playerName, gems: s.gems }));
      } catch {
        return FALLBACK_LEADERBOARD;
      }
    },
    enabled: !isFetching,
  });
}

export function useHasSubmittedScore() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["hasSubmittedScore"],
    queryFn: async () => {
      if (!actor) return false;
      try {
        return await actor.hasSubmittedScore();
      } catch {
        return false;
      }
    },
    enabled: !isFetching,
  });
}

export function useSubmitScore() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      playerName,
      gems,
    }: { playerName: string; gems: bigint }) => {
      if (!actor) throw new Error("Not connected");
      await actor.submitScore(playerName, gems);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
      queryClient.invalidateQueries({ queryKey: ["hasSubmittedScore"] });
    },
  });
}
